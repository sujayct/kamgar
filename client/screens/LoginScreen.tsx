import React, { useState } from "react";
import { StyleSheet, View, Image, KeyboardAvoidingView, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { InputField } from "@/components/InputField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { LanguageToggle } from "@/components/LanguageToggle";
import { AppColors, Spacing, BorderRadius } from "@/constants/theme";
import { useApp } from "@/context/AppContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, "Login">;

interface LoginScreenProps {
  navigation: LoginScreenNavigationProp;
}

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const insets = useSafeAreaInsets();
  const { t, language, setLanguage } = useApp();
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = () => {
    if (mobile.length === 10) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setShowOtp(true);
    }
  };

  const handleVerifyOtp = () => {
    if (otp.length >= 4) {
      setLoading(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setTimeout(() => {
        setLoading(false);
        navigation.navigate("RoleSelection", { mobile });
      }, 300);
    }
  };

  const isOtpValid = otp.length >= 4;

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top + Spacing["3xl"] }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <ThemedText style={styles.appName}>{t.appName}</ThemedText>
        <ThemedText style={styles.tagline}>{t.tagline}</ThemedText>
      </View>

      <View style={styles.content}>
        <LanguageToggle currentLanguage={language} onLanguageChange={setLanguage} />

        <View style={styles.form}>
          <InputField
            label={t.enterMobile}
            icon="phone"
            placeholder="9876543210"
            keyboardType="phone-pad"
            maxLength={10}
            value={mobile}
            onChangeText={setMobile}
            editable={!showOtp}
            testID="input-mobile"
          />

          {showOtp ? (
            <InputField
              label={t.enterOtp}
              icon="lock"
              placeholder="1234"
              keyboardType="number-pad"
              maxLength={6}
              value={otp}
              onChangeText={setOtp}
              testID="input-otp"
            />
          ) : null}

          {!showOtp ? (
            <PrimaryButton
              onPress={handleSendOtp}
              icon="send"
              size="large"
              disabled={mobile.length !== 10}
              testID="button-send-otp"
            >
              {t.sendOtp}
            </PrimaryButton>
          ) : (
            <PrimaryButton
              onPress={handleVerifyOtp}
              icon="check-circle"
              size="large"
              loading={loading}
              disabled={!isOtpValid}
              testID="button-verify-otp"
            >
              {t.verifyOtp}
            </PrimaryButton>
          )}
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.xl }]}>
        <ThemedText style={styles.footerText}>KrushiSeva</ThemedText>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.surface,
  },
  header: {
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing["2xl"],
    backgroundColor: AppColors.primary,
    borderBottomLeftRadius: BorderRadius["2xl"],
    borderBottomRightRadius: BorderRadius["2xl"],
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: Spacing.md,
  },
  appName: {
    fontSize: 32,
    fontWeight: "700",
    color: "#fff",
    marginBottom: Spacing.xs,
  },
  tagline: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
  },
  content: {
    flex: 1,
    padding: Spacing.xl,
    gap: Spacing["2xl"],
  },
  form: {
    gap: Spacing.xl,
  },
  footer: {
    alignItems: "center",
    paddingTop: Spacing.lg,
  },
  footerText: {
    fontSize: 14,
    color: AppColors.textSecondary,
  },
});
