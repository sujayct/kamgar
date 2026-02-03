import React from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { StatusToggle } from "@/components/StatusToggle";
import { CategoryCard } from "@/components/CategoryCard";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { AppColors, Spacing, BorderRadius } from "@/constants/theme";
import { useApp, WorkerStatus, WorkerProfile } from "@/context/AppContext";

const CATEGORIES = [
  { id: "farming", icon: "sun" as const },
  { id: "housekeeping", icon: "home" as const },
  { id: "painter", icon: "edit-3" as const },
  { id: "electrician", icon: "zap" as const },
  { id: "plumber", icon: "tool" as const },
  { id: "tractorDriver", icon: "truck" as const },
  { id: "machineOperator", icon: "settings" as const },
];

export default function WorkerAvailabilityScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { t, user, updateWorkerStatus, updateUser } = useApp();

  const workerUser = user as WorkerProfile;
  const currentStatus = workerUser?.status || "available";
  const currentSkills = workerUser?.skills || [];

  const getCategoryName = (id: string) => {
    const map: Record<string, string> = {
      farming: t.farming,
      housekeeping: t.housekeeping,
      painter: t.painter,
      electrician: t.electrician,
      plumber: t.plumber,
      tractorDriver: t.tractorDriver,
      machineOperator: t.machineOperator,
      other: t.other,
    };
    return map[id] || id;
  };

  const handleStatusChange = (status: WorkerStatus) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    updateWorkerStatus(status);
  };

  const handleCategoryToggle = (categoryId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newSkills = currentSkills.includes(categoryId)
      ? currentSkills.filter((s) => s !== categoryId)
      : [...currentSkills, categoryId];
    updateUser({ skills: newSkills });
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={styles.container}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>{t.setAvailability}</ThemedText>
        <StatusToggle
          currentStatus={currentStatus}
          onStatusChange={handleStatusChange}
        />
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>{t.selectCategory}</ThemedText>
        <ThemedText style={styles.sectionSubtitle}>
          {t.skills}: {currentSkills.length}
        </ThemedText>
        <View style={styles.categoryGrid}>
          {CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.id}
              icon={cat.icon}
              name={getCategoryName(cat.id)}
              selected={currentSkills.includes(cat.id)}
              onPress={() => handleCategoryToggle(cat.id)}
            />
          ))}
        </View>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.surface,
  },
  section: {
    marginBottom: Spacing["2xl"],
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: AppColors.textPrimary,
    marginBottom: Spacing.md,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: AppColors.textSecondary,
    marginBottom: Spacing.md,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
});
