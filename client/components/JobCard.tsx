import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing, Shadows } from "@/constants/theme";
import { Job, useApp } from "@/context/AppContext";

interface JobCardProps {
  job: Job;
  onAccept?: () => void;
  onReject?: () => void;
}

const AnimatedView = Animated.createAnimatedComponent(View);

const CATEGORY_ICONS: Record<string, keyof typeof Feather.glyphMap> = {
  farming: "sun",
  housekeeping: "home",
  painter: "edit-3",
  electrician: "zap",
  plumber: "tool",
  tractorDriver: "truck",
  machineOperator: "settings",
  other: "more-horizontal",
};

export function JobCard({ job, onAccept, onReject }: JobCardProps) {
  const { t } = useApp();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleAccept = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    scale.value = withSpring(1.02, { damping: 15, stiffness: 150 });
    setTimeout(() => {
      scale.value = withSpring(1, { damping: 15, stiffness: 150 });
      onAccept?.();
    }, 150);
  };

  const handleReject = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onReject?.();
  };

  const getCategoryName = (category: string) => {
    const categoryMap: Record<string, string> = {
      farming: t.farming,
      housekeeping: t.housekeeping,
      painter: t.painter,
      electrician: t.electrician,
      plumber: t.plumber,
      tractorDriver: t.tractorDriver,
      machineOperator: t.machineOperator,
      other: t.other,
    };
    return categoryMap[category] || category;
  };

  return (
    <AnimatedView style={[styles.card, animatedStyle]}>
      <View style={styles.header}>
        <View style={styles.categoryIcon}>
          <Feather
            name={CATEGORY_ICONS[job.category] || "briefcase"}
            size={24}
            color={AppColors.secondary}
          />
        </View>
        <View style={styles.headerInfo}>
          <ThemedText style={styles.title}>{job.workType}</ThemedText>
          <ThemedText style={styles.category}>
            {getCategoryName(job.category)}
          </ThemedText>
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Feather name="map-pin" size={16} color={AppColors.textSecondary} />
          <ThemedText style={styles.detailText}>{job.village}</ThemedText>
        </View>
        <View style={styles.detailRow}>
          <Feather name="calendar" size={16} color={AppColors.textSecondary} />
          <ThemedText style={styles.detailText}>{job.date}</ThemedText>
        </View>
        <View style={styles.detailRow}>
          <Feather name="clock" size={16} color={AppColors.textSecondary} />
          <ThemedText style={styles.detailText}>{job.duration}</ThemedText>
        </View>
        <View style={styles.detailRow}>
          <Feather name="users" size={16} color={AppColors.textSecondary} />
          <ThemedText style={styles.detailText}>
            {job.numWorkers} {t.numWorkers}
          </ThemedText>
        </View>
      </View>

      <View style={styles.wageContainer}>
        <ThemedText style={styles.wageLabel}>{t.expectedWage}:</ThemedText>
        <ThemedText style={styles.wageAmount}>
          ₹{job.expectedWage} {t.perDay}
        </ThemedText>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.rejectButton} onPress={handleReject}>
          <Feather name="x" size={20} color={AppColors.error} />
          <ThemedText style={styles.rejectText}>{t.reject}</ThemedText>
        </Pressable>
        <Pressable style={styles.acceptButton} onPress={handleAccept}>
          <Feather name="check" size={20} color="#fff" />
          <ThemedText style={styles.acceptText}>{t.accept}</ThemedText>
        </Pressable>
      </View>
    </AnimatedView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: AppColors.secondary,
    ...Shadows.small,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#fff3e0",
    alignItems: "center",
    justifyContent: "center",
  },
  headerInfo: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  category: {
    fontSize: 14,
    color: AppColors.secondary,
    fontWeight: "500",
  },
  details: {
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  detailText: {
    fontSize: 14,
    color: AppColors.textSecondary,
  },
  wageContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f5f5f5",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
  },
  wageLabel: {
    fontSize: 14,
    color: AppColors.textSecondary,
  },
  wageAmount: {
    fontSize: 18,
    fontWeight: "700",
    color: AppColors.primary,
  },
  actions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  rejectButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    backgroundColor: "#ffebee",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  rejectText: {
    color: AppColors.error,
    fontWeight: "600",
  },
  acceptButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    backgroundColor: AppColors.primary,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  acceptText: {
    color: "#fff",
    fontWeight: "600",
  },
});
