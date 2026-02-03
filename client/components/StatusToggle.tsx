import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  interpolateColor,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing, Shadows } from "@/constants/theme";
import { WorkerStatus, useApp } from "@/context/AppContext";

interface StatusToggleProps {
  currentStatus: WorkerStatus;
  onStatusChange: (status: WorkerStatus) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const statuses: WorkerStatus[] = ["available", "busy", "notAvailable"];

export function StatusToggle({ currentStatus, onStatusChange }: StatusToggleProps) {
  const { t } = useApp();

  const getStatusConfig = (status: WorkerStatus) => {
    switch (status) {
      case "available":
        return {
          label: t.available,
          color: AppColors.primary,
          bg: AppColors.available,
          icon: "check-circle",
        };
      case "busy":
        return {
          label: t.busy,
          color: AppColors.warning,
          bg: AppColors.busy,
          icon: "clock",
        };
      default:
        return {
          label: t.notAvailable,
          color: AppColors.error,
          bg: AppColors.unavailable,
          icon: "x-circle",
        };
    }
  };

  const handlePress = (status: WorkerStatus) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onStatusChange(status);
  };

  return (
    <View style={styles.container}>
      {statuses.map((status) => {
        const config = getStatusConfig(status);
        const isSelected = currentStatus === status;

        return (
          <Pressable
            key={status}
            style={[
              styles.option,
              isSelected && { backgroundColor: config.bg, borderColor: config.color },
            ]}
            onPress={() => handlePress(status)}
          >
            <View
              style={[
                styles.indicator,
                { backgroundColor: isSelected ? config.color : AppColors.border },
              ]}
            />
            <ThemedText
              style={[
                styles.label,
                isSelected && { color: config.color, fontWeight: "700" },
              ]}
            >
              {config.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
    padding: Spacing.xl,
    backgroundColor: "#f9f9f9",
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: "transparent",
  },
  indicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: "500",
    color: AppColors.textSecondary,
  },
});
