import React, { useState } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation, CommonActions } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { InputField } from "@/components/InputField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { LanguageToggle } from "@/components/LanguageToggle";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { AppColors, Spacing, BorderRadius } from "@/constants/theme";
import { useApp, WorkerProfile } from "@/context/AppContext";

export default function WorkerProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation();
  const { t, language, setLanguage, user, updateUser, logout } = useApp();

  const workerUser = user as WorkerProfile;

  const [name, setName] = useState(workerUser?.name || "");
  const [village, setVillage] = useState(workerUser?.village || "");
  const [dailyWage, setDailyWage] = useState(workerUser?.dailyWage?.toString() || "");
  const [experience, setExperience] = useState(workerUser?.experience?.toString() || "");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await updateUser({
      name,
      village,
      dailyWage: parseInt(dailyWage) || 0,
      experience: parseInt(experience) || 0,
    });
    setLoading(false);
  };

  const handleLogout = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await logout();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Login" }],
      })
    );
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
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <ThemedText style={styles.avatarText}>
            {name ? name.charAt(0) : workerUser?.mobile?.charAt(0) || "W"}
          </ThemedText>
        </View>
        <ThemedText style={styles.mobile}>{workerUser?.mobile}</ThemedText>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>{t.language}</ThemedText>
        <LanguageToggle currentLanguage={language} onLanguageChange={setLanguage} />
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>{t.updateProfile}</ThemedText>
        <View style={styles.form}>
          <InputField
            label={t.name}
            placeholder={t.name}
            icon="user"
            value={name}
            onChangeText={setName}
          />
          <InputField
            label={t.village}
            placeholder={t.village}
            icon="map-pin"
            value={village}
            onChangeText={setVillage}
          />
          <InputField
            label={`${t.dailyWage} (₹)`}
            placeholder="500"
            icon="tag"
            keyboardType="number-pad"
            value={dailyWage}
            onChangeText={setDailyWage}
          />
          <InputField
            label={`${t.experience} (${t.years})`}
            placeholder="5"
            icon="briefcase"
            keyboardType="number-pad"
            value={experience}
            onChangeText={setExperience}
          />
        </View>
        <PrimaryButton
          onPress={handleSave}
          icon="save"
          loading={loading}
          style={styles.saveButton}
        >
          {t.save}
        </PrimaryButton>
      </View>

      <View style={styles.logoutSection}>
        <Pressable style={styles.logoutButton} onPress={handleLogout}>
          <Feather name="log-out" size={20} color={AppColors.error} />
          <ThemedText style={styles.logoutText}>{t.logout}</ThemedText>
        </Pressable>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.surface,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: AppColors.secondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#fff",
  },
  mobile: {
    fontSize: 18,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: AppColors.textPrimary,
    marginBottom: Spacing.md,
  },
  form: {
    gap: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  saveButton: {
    marginTop: Spacing.md,
  },
  logoutSection: {
    marginTop: Spacing.xl,
    alignItems: "center",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
    color: AppColors.error,
  },
});
