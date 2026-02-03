import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Language, getTranslation } from "@/constants/translations";

export type UserRole = "user" | "worker" | null;
export type WorkerStatus = "available" | "busy" | "notAvailable";
export type { Language };

export interface User {
  id: string;
  name: string;
  mobile: string;
  village: string;
  role: UserRole;
}

export interface WorkerProfile extends User {
  skills: string[];
  dailyWage: number;
  experience: number;
  status: WorkerStatus;
}

export interface Job {
  id: string;
  userId: string;
  category: string;
  workType: string;
  date: string;
  duration: string;
  numWorkers: number;
  expectedWage: number;
  village: string;
  status: "open" | "assigned" | "completed";
  createdAt: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: ReturnType<typeof getTranslation>;
  isLoggedIn: boolean;
  user: User | WorkerProfile | null;
  userRole: UserRole;
  login: (mobile: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<User | WorkerProfile>) => Promise<void>;
  workers: WorkerProfile[];
  jobs: Job[];
  addJob: (job: Omit<Job, "id" | "createdAt" | "status">) => Promise<void>;
  updateWorkerStatus: (status: WorkerStatus) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const MOCK_WORKERS: WorkerProfile[] = [
  {
    id: "w1",
    name: "रामचंद्र पाटील",
    mobile: "9876543210",
    village: "शिरूर",
    role: "worker",
    skills: ["farming", "tractorDriver"],
    dailyWage: 500,
    experience: 10,
    status: "available",
  },
  {
    id: "w2",
    name: "सुनीता जाधव",
    mobile: "9876543211",
    village: "पुणे",
    role: "worker",
    skills: ["housekeeping"],
    dailyWage: 400,
    experience: 5,
    status: "available",
  },
  {
    id: "w3",
    name: "विजय शिंदे",
    mobile: "9876543212",
    village: "सातारा",
    role: "worker",
    skills: ["electrician", "plumber"],
    dailyWage: 600,
    experience: 8,
    status: "busy",
  },
  {
    id: "w4",
    name: "गणेश माळी",
    mobile: "9876543213",
    village: "कोल्हापूर",
    role: "worker",
    skills: ["painter"],
    dailyWage: 550,
    experience: 6,
    status: "available",
  },
  {
    id: "w5",
    name: "प्रकाश गायकवाड",
    mobile: "9876543214",
    village: "नाशिक",
    role: "worker",
    skills: ["machineOperator", "farming"],
    dailyWage: 700,
    experience: 12,
    status: "available",
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("marathi");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | WorkerProfile | null>(null);
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [workers] = useState<WorkerProfile[]>(MOCK_WORKERS);
  const [jobs, setJobs] = useState<Job[]>([]);

  const t = getTranslation(language);

  useEffect(() => {
    loadStoredData();
  }, []);

  const loadStoredData = async () => {
    try {
      const storedLang = await AsyncStorage.getItem("language");
      if (storedLang) {
        setLanguageState(storedLang as Language);
      }

      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setUserRole(userData.role);
        setIsLoggedIn(true);
      }

      const storedJobs = await AsyncStorage.getItem("jobs");
      if (storedJobs) {
        setJobs(JSON.parse(storedJobs));
      }
    } catch (error) {
      console.error("Error loading stored data:", error);
    }
  };

  const setLanguage = async (lang: Language) => {
    setLanguageState(lang);
    await AsyncStorage.setItem("language", lang);
  };

  const login = async (mobile: string, role: UserRole) => {
    const newUser: User | WorkerProfile = role === "worker"
      ? {
          id: `user_${Date.now()}`,
          name: "",
          mobile,
          village: "",
          role,
          skills: [],
          dailyWage: 0,
          experience: 0,
          status: "available" as WorkerStatus,
        }
      : {
          id: `user_${Date.now()}`,
          name: "",
          mobile,
          village: "",
          role,
        };

    setUser(newUser);
    setUserRole(role);
    setIsLoggedIn(true);
    await AsyncStorage.setItem("user", JSON.stringify(newUser));
  };

  const logout = async () => {
    setUser(null);
    setUserRole(null);
    setIsLoggedIn(false);
    await AsyncStorage.removeItem("user");
  };

  const updateUser = async (userData: Partial<User | WorkerProfile>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      await AsyncStorage.setItem("user", JSON.stringify(updatedUser));
    }
  };

  const addJob = async (jobData: Omit<Job, "id" | "createdAt" | "status">) => {
    const newJob: Job = {
      ...jobData,
      id: `job_${Date.now()}`,
      status: "open",
      createdAt: new Date().toISOString(),
    };
    const updatedJobs = [newJob, ...jobs];
    setJobs(updatedJobs);
    await AsyncStorage.setItem("jobs", JSON.stringify(updatedJobs));
  };

  const updateWorkerStatus = async (status: WorkerStatus) => {
    if (user && userRole === "worker") {
      const updatedUser = { ...user, status } as WorkerProfile;
      setUser(updatedUser);
      await AsyncStorage.setItem("user", JSON.stringify(updatedUser));
    }
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        isLoggedIn,
        user,
        userRole,
        login,
        logout,
        updateUser,
        workers,
        jobs,
        addJob,
        updateWorkerStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
