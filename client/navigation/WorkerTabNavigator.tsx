import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Platform, StyleSheet, View } from "react-native";

import WorkerJobsScreen from "@/screens/WorkerJobsScreen";
import WorkerAvailabilityScreen from "@/screens/WorkerAvailabilityScreen";
import WorkerProfileScreen from "@/screens/WorkerProfileScreen";
import { useTheme } from "@/hooks/useTheme";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useApp } from "@/context/AppContext";
import { AppColors } from "@/constants/theme";
import { ThemedText } from "@/components/ThemedText";

export type WorkerTabParamList = {
  JobsTab: undefined;
  AvailabilityTab: undefined;
  ProfileTab: undefined;
};

const Tab = createBottomTabNavigator<WorkerTabParamList>();

export default function WorkerTabNavigator() {
  const { theme, isDark } = useTheme();
  const { t, jobs } = useApp();
  const screenOptions = useScreenOptions();

  const openJobsCount = jobs.filter((j) => j.status === "open").length;

  return (
    <Tab.Navigator
      initialRouteName="JobsTab"
      screenOptions={{
        ...screenOptions,
        tabBarActiveTintColor: AppColors.secondary,
        tabBarInactiveTintColor: theme.tabIconDefault,
        tabBarStyle: {
          position: "absolute",
          backgroundColor: Platform.select({
            ios: "transparent",
            android: theme.backgroundRoot,
          }),
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarBackground: () =>
          Platform.OS === "ios" ? (
            <BlurView
              intensity={100}
              tint={isDark ? "dark" : "light"}
              style={StyleSheet.absoluteFill}
            />
          ) : null,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <Tab.Screen
        name="JobsTab"
        component={WorkerJobsScreen}
        options={{
          title: t.jobs,
          headerTitle: t.jobs,
          tabBarIcon: ({ color, size }) => (
            <View>
              <Feather name="briefcase" size={size} color={color} />
              {openJobsCount > 0 ? (
                <View style={styles.badge}>
                  <ThemedText style={styles.badgeText}>{openJobsCount}</ThemedText>
                </View>
              ) : null}
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="AvailabilityTab"
        component={WorkerAvailabilityScreen}
        options={{
          title: t.availability,
          headerTitle: t.availability,
          tabBarIcon: ({ color, size }) => (
            <Feather name="clock" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={WorkerProfileScreen}
        options={{
          title: t.profile,
          headerTitle: t.profile,
          tabBarIcon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: "absolute",
    top: -4,
    right: -8,
    backgroundColor: AppColors.secondary,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
});
