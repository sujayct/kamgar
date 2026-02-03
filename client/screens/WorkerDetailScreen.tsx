import React, { useState } from "react";
import { StyleSheet, View, ScrollView, Linking, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { PrimaryButton } from "@/components/PrimaryButton";
import { AppColors, Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { useApp, WorkerProfile } from "@/context/AppContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type WorkerDetailScreenRouteProp = RouteProp<RootStackParamList, "WorkerDetail">;
type WorkerDetailScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface WorkerDetailScreenProps {
  route: WorkerDetailScreenRouteProp;
  navigation: WorkerDetailScreenNavigationProp;
}

export default function WorkerDetailScreen({ route, navigation }: WorkerDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { t, workers } = useApp();
  const { workerId } = route.params;
  const [confirmed, setConfirmed] = useState(false);
  const scale = useSharedValue(1);

  const worker = workers.find((w) => w.id === workerId);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (!worker) {
    return (
      <View style={[styles.container, { paddingTop: headerHeight + Spacing.xl }]}>
        <ThemedText>{t.noWorkersFound}</ThemedText>
      </View>
    );
  }

  const getStatusStyle = () => {
    switch (worker.status) {
      case "available":
        return { bg: AppColors.available, color: AppColors.primary, text: t.available };
      case "busy":
        return { bg: AppColors.busy, color: AppColors.warning, text: t.busy };
      default:
        return { bg: AppColors.unavailable, color: AppColors.error, text: t.notAvailable };
    }
  };

  const statusStyle = getStatusStyle();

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

  const handleCall = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Linking.openURL(`tel:${worker.mobile}`);
  };

  const handleChat = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate("Chat", { workerId: worker.id });
  };

  const handleConfirm = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    scale.value = withSequence(
      withSpring(1.05, { damping: 10 }),
      withSpring(1, { damping: 15 })
    );
    setConfirmed(true);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: Spacing["3xl"],
          paddingHorizontal: Spacing.lg,
        }}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
      >
        <Animated.View style={[styles.profileSection, animatedStyle]}>
          <View style={styles.avatar}>
            <ThemedText style={styles.avatarText}>{worker.name.charAt(0)}</ThemedText>
          </View>
          <ThemedText style={styles.name}>{worker.name}</ThemedText>
          <View style={styles.locationRow}>
            <Feather name="map-pin" size={16} color={AppColors.textSecondary} />
            <ThemedText style={styles.village}>{worker.village}</ThemedText>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
            <View style={[styles.statusDot, { backgroundColor: statusStyle.color }]} />
            <ThemedText style={[styles.statusText, { color: statusStyle.color }]}>
              {statusStyle.text}
            </ThemedText>
          </View>
        </Animated.View>

        {confirmed ? (
          <View style={styles.confirmedBanner}>
            <View style={styles.confirmedIcon}>
              <Feather name="check-circle" size={32} color="#fff" />
            </View>
            <ThemedText style={styles.confirmedText}>{t.workerConfirmed}</ThemedText>
          </View>
        ) : null}

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <View style={[styles.infoIconBg, { backgroundColor: "#e8f5e9" }]}>
                <Feather name="briefcase" size={24} color={AppColors.primary} />
              </View>
              <ThemedText style={styles.infoValue}>
                {worker.experience} {t.years}
              </ThemedText>
              <ThemedText style={styles.infoLabel}>{t.experience}</ThemedText>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoItem}>
              <View style={[styles.infoIconBg, { backgroundColor: "#fff3e0" }]}>
                <Feather name="tag" size={24} color={AppColors.secondary} />
              </View>
              <ThemedText style={styles.infoValue}>₹{worker.dailyWage}</ThemedText>
              <ThemedText style={styles.infoLabel}>{t.perDay}</ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>{t.skills}</ThemedText>
          <View style={styles.skillsGrid}>
            {worker.skills.map((skill) => (
              <View key={skill} style={styles.skillChip}>
                <ThemedText style={styles.skillText}>{getCategoryName(skill)}</ThemedText>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>{t.mobile}</ThemedText>
          <Pressable style={styles.mobileRow} onPress={handleCall}>
            <View style={styles.mobileIconBg}>
              <Feather name="phone" size={20} color={AppColors.primary} />
            </View>
            <ThemedText style={styles.mobileText}>{worker.mobile}</ThemedText>
            <Feather name="chevron-right" size={20} color={AppColors.textSecondary} />
          </Pressable>
        </View>

        <View style={styles.quickActions}>
          <Pressable style={styles.quickActionButton} onPress={handleCall}>
            <View style={[styles.quickActionIcon, { backgroundColor: "#e8f5e9" }]}>
              <Feather name="phone" size={24} color={AppColors.primary} />
            </View>
            <ThemedText style={styles.quickActionText}>{t.callNow}</ThemedText>
          </Pressable>
          <Pressable style={styles.quickActionButton} onPress={handleChat}>
            <View style={[styles.quickActionIcon, { backgroundColor: "#e3f2fd" }]}>
              <Feather name="message-circle" size={24} color="#1976d2" />
            </View>
            <ThemedText style={styles.quickActionText}>{t.chat}</ThemedText>
          </Pressable>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        {!confirmed ? (
          <PrimaryButton
            onPress={handleConfirm}
            icon="check-circle"
            size="large"
            testID="button-confirm"
          >
            {t.confirmWorker}
          </PrimaryButton>
        ) : (
          <View style={styles.confirmedFooter}>
            <PrimaryButton
              onPress={handleCall}
              icon="phone"
              style={styles.halfButton}
              testID="button-call"
            >
              {t.call}
            </PrimaryButton>
            <PrimaryButton
              onPress={handleChat}
              icon="message-circle"
              variant="secondary"
              style={styles.halfButton}
              testID="button-chat"
            >
              {t.chat}
            </PrimaryButton>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.surface,
  },
  scrollView: {
    flex: 1,
  },
  profileSection: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: AppColors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
    ...Shadows.medium,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: "700",
    color: "#fff",
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: AppColors.textPrimary,
    marginBottom: Spacing.xs,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  village: {
    fontSize: 16,
    color: AppColors.textSecondary,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
  },
  confirmedBanner: {
    backgroundColor: AppColors.primary,
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  confirmedIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  confirmedText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
  },
  infoCard: {
    backgroundColor: AppColors.background,
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  infoItem: {
    flex: 1,
    alignItems: "center",
  },
  infoIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  divider: {
    width: 1,
    height: 60,
    backgroundColor: AppColors.border,
  },
  infoValue: {
    fontSize: 20,
    fontWeight: "700",
    color: AppColors.textPrimary,
  },
  infoLabel: {
    fontSize: 14,
    color: AppColors.textSecondary,
    marginTop: Spacing.xs,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: AppColors.textPrimary,
    marginBottom: Spacing.md,
  },
  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  skillChip: {
    backgroundColor: "#e8f5e9",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  skillText: {
    fontSize: 14,
    fontWeight: "500",
    color: AppColors.primary,
  },
  mobileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    backgroundColor: AppColors.background,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  mobileIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e8f5e9",
    alignItems: "center",
    justifyContent: "center",
  },
  mobileText: {
    flex: 1,
    fontSize: 18,
    color: AppColors.primary,
    fontWeight: "600",
  },
  quickActions: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  quickActionButton: {
    flex: 1,
    alignItems: "center",
    backgroundColor: AppColors.background,
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    backgroundColor: AppColors.surface,
    borderTopWidth: 1,
    borderTopColor: AppColors.border,
  },
  confirmedFooter: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  halfButton: {
    flex: 1,
  },
});
