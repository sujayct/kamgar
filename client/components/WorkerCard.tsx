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
import { WorkerProfile, useApp } from "@/context/AppContext";

interface WorkerCardProps {
  worker: WorkerProfile;
  onPress?: () => void;
  onCall?: () => void;
  onChat?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function WorkerCard({ worker, onPress, onCall, onChat }: WorkerCardProps) {
  const { t } = useApp();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const getStatusStyle = () => {
    switch (worker.status) {
      case "available":
        return { bg: AppColors.available, color: AppColors.primary };
      case "busy":
        return { bg: AppColors.busy, color: AppColors.warning };
      default:
        return { bg: AppColors.unavailable, color: AppColors.error };
    }
  };

  const getStatusText = () => {
    switch (worker.status) {
      case "available":
        return t.available;
      case "busy":
        return t.busy;
      default:
        return t.notAvailable;
    }
  };

  const statusStyle = getStatusStyle();

  const handleCall = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onCall?.();
  };

  const handleChat = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onChat?.();
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.card, animatedStyle]}
    >
      <View style={styles.content}>
        <View style={styles.avatar}>
          <ThemedText style={styles.avatarText}>
            {worker.name.charAt(0)}
          </ThemedText>
        </View>
        <View style={styles.info}>
          <ThemedText style={styles.name}>{worker.name}</ThemedText>
          <ThemedText style={styles.details}>
            {worker.village} | {worker.experience} {t.years} {t.experience}
          </ThemedText>
          <ThemedText style={styles.wage}>
            ₹{worker.dailyWage} {t.perDay}
          </ThemedText>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
            <ThemedText style={[styles.statusText, { color: statusStyle.color }]}>
              {getStatusText()}
            </ThemedText>
          </View>
        </View>
      </View>
      <View style={styles.actions}>
        <Pressable
          style={styles.callButton}
          onPress={handleCall}
        >
          <Feather name="phone" size={20} color={AppColors.primary} />
          <ThemedText style={styles.callText}>{t.call}</ThemedText>
        </Pressable>
        <Pressable
          style={styles.chatButton}
          onPress={handleChat}
        >
          <Feather name="message-circle" size={20} color="#1976d2" />
          <ThemedText style={styles.chatText}>{t.chat}</ThemedText>
        </Pressable>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: AppColors.border,
    ...Shadows.small,
  },
  content: {
    flexDirection: "row",
    gap: Spacing.lg,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: AppColors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: AppColors.textPrimary,
    marginBottom: 4,
  },
  details: {
    fontSize: 14,
    color: AppColors.textSecondary,
    marginBottom: 4,
  },
  wage: {
    fontSize: 14,
    fontWeight: "600",
    color: AppColors.primary,
    marginBottom: 8,
  },
  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  callButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    backgroundColor: "#e8f5e9",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  callText: {
    color: AppColors.primary,
    fontWeight: "600",
  },
  chatButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    backgroundColor: "#e3f2fd",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  chatText: {
    color: "#1976d2",
    fontWeight: "600",
  },
});
