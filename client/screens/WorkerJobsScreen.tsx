import React, { useState } from "react";
import { StyleSheet, View, FlatList, Image, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { JobCard } from "@/components/JobCard";
import { AppColors, Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { useApp, Job } from "@/context/AppContext";

type JobFilter = "all" | "today" | "thisWeek";

export default function WorkerJobsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { t, jobs } = useApp();
  const [filter, setFilter] = useState<JobFilter>("all");
  const [acceptedJobs, setAcceptedJobs] = useState<string[]>([]);
  const notificationScale = useSharedValue(1);

  const openJobs = jobs.filter((job) => job.status === "open" && !acceptedJobs.includes(job.id));

  const handleAccept = (job: Job) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    notificationScale.value = withSequence(
      withSpring(1.1, { damping: 10 }),
      withSpring(1, { damping: 15 })
    );
    setAcceptedJobs((prev) => [...prev, job.id]);
  };

  const handleReject = (job: Job) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const notificationStyle = useAnimatedStyle(() => ({
    transform: [{ scale: notificationScale.value }],
  }));

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.statsRow}>
        <Animated.View style={[styles.statCard, styles.statCardPrimary, notificationStyle]}>
          <View style={styles.statIcon}>
            <Feather name="briefcase" size={24} color="#fff" />
          </View>
          <ThemedText style={styles.statValue}>{openJobs.length}</ThemedText>
          <ThemedText style={styles.statLabel}>{t.activeJobs}</ThemedText>
        </Animated.View>
        <View style={[styles.statCard, styles.statCardSecondary]}>
          <View style={[styles.statIcon, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
            <Feather name="check-circle" size={24} color="#fff" />
          </View>
          <ThemedText style={styles.statValue}>{acceptedJobs.length}</ThemedText>
          <ThemedText style={styles.statLabel}>{t.completedJobs}</ThemedText>
        </View>
      </View>

      <View style={styles.filterRow}>
        {(["all", "today", "thisWeek"] as JobFilter[]).map((f) => (
          <Pressable
            key={f}
            style={[styles.filterButton, filter === f && styles.filterButtonActive]}
            onPress={() => setFilter(f)}
          >
            <ThemedText
              style={[styles.filterText, filter === f && styles.filterTextActive]}
            >
              {f === "all" ? t.all : f === "today" ? t.today : t.thisWeek}
            </ThemedText>
          </Pressable>
        ))}
      </View>

      {openJobs.length > 0 ? (
        <View style={styles.alertBanner}>
          <View style={styles.alertIcon}>
            <Feather name="bell" size={20} color={AppColors.secondary} />
          </View>
          <View style={styles.alertContent}>
            <ThemedText style={styles.alertTitle}>{t.newJobAlert}</ThemedText>
            <ThemedText style={styles.alertSubtitle}>
              {openJobs.length} {t.jobs} {t.available}
            </ThemedText>
          </View>
        </View>
      ) : null}

      <ThemedText style={styles.sectionTitle}>
        {t.jobs} ({openJobs.length})
      </ThemedText>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={require("../../assets/images/empty-jobs.png")}
        style={styles.emptyImage}
        resizeMode="contain"
      />
      <ThemedText style={styles.emptyText}>{t.noJobsFound}</ThemedText>
      <ThemedText style={styles.emptySubtext}>
        {t.setAvailability}
      </ThemedText>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing.xl,
          paddingHorizontal: Spacing.lg,
          flexGrow: 1,
        }}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        ListHeaderComponent={renderHeader}
        data={openJobs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <JobCard
            job={item}
            onAccept={() => handleAccept(item)}
            onReject={() => handleReject(item)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={renderEmptyState}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.surface,
  },
  list: {
    flex: 1,
  },
  header: {
    gap: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    alignItems: "center",
  },
  statCardPrimary: {
    backgroundColor: AppColors.primary,
  },
  statCardSecondary: {
    backgroundColor: AppColors.secondary,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
  },
  statLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    marginTop: 2,
  },
  filterRow: {
    flexDirection: "row",
    backgroundColor: AppColors.background,
    borderRadius: BorderRadius.md,
    padding: 4,
  },
  filterButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    alignItems: "center",
    borderRadius: BorderRadius.sm,
  },
  filterButtonActive: {
    backgroundColor: "#fff",
    ...Shadows.small,
  },
  filterText: {
    fontSize: 14,
    fontWeight: "600",
    color: AppColors.textSecondary,
  },
  filterTextActive: {
    color: AppColors.primary,
  },
  alertBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff3e0",
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    gap: Spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: AppColors.secondary,
  },
  alertIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ffe0b2",
    alignItems: "center",
    justifyContent: "center",
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: AppColors.textPrimary,
  },
  alertSubtitle: {
    fontSize: 14,
    color: AppColors.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: AppColors.textPrimary,
  },
  separator: {
    height: Spacing.md,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["5xl"],
  },
  emptyImage: {
    width: 200,
    height: 200,
    marginBottom: Spacing.xl,
    opacity: 0.8,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: AppColors.textSecondary,
    textAlign: "center",
  },
  emptySubtext: {
    fontSize: 14,
    color: AppColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.sm,
  },
});
