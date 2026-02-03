import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "@/screens/LoginScreen";
import RoleSelectionScreen from "@/screens/RoleSelectionScreen";
import WorkerDetailScreen from "@/screens/WorkerDetailScreen";
import ChatScreen from "@/screens/ChatScreen";
import UserTabNavigator from "@/navigation/UserTabNavigator";
import WorkerTabNavigator from "@/navigation/WorkerTabNavigator";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useApp } from "@/context/AppContext";

export type RootStackParamList = {
  Login: undefined;
  RoleSelection: { mobile: string };
  Main: undefined;
  WorkerMain: undefined;
  WorkerDetail: { workerId: string };
  Chat: { workerId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();
  const { isLoggedIn, userRole, t, workers } = useApp();

  const getWorkerName = (workerId: string) => {
    const worker = workers.find((w) => w.id === workerId);
    return worker?.name || t.chat;
  };

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      {!isLoggedIn ? (
        <>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="RoleSelection"
            component={RoleSelectionScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : userRole === "worker" ? (
        <>
          <Stack.Screen
            name="WorkerMain"
            component={WorkerTabNavigator}
            options={{ headerShown: false }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="Main"
            component={UserTabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="WorkerDetail"
            component={WorkerDetailScreen}
            options={{
              headerTitle: t.confirmWorker,
              presentation: "card",
            }}
          />
          <Stack.Screen
            name="Chat"
            component={ChatScreen}
            options={({ route }) => ({
              headerTitle: getWorkerName(route.params.workerId),
              presentation: "card",
            })}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
