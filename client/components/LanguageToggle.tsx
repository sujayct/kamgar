import React from "react";
import { StyleSheet, View, Pressable, ScrollView } from "react-native";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";
import { Language } from "@/constants/translations";

interface LanguageToggleProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

const languages: { id: Language; label: string }[] = [
  { id: "marathi", label: "मराठी" },
  { id: "hindi", label: "हिंदी" },
  { id: "english", label: "English" },
];

export function LanguageToggle({ currentLanguage, onLanguageChange }: LanguageToggleProps) {
  const handlePress = (lang: Language) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onLanguageChange(lang);
  };

  return (
    <View style={styles.container}>
      {languages.map((lang) => (
        <Pressable
          key={lang.id}
          style={[
            styles.button,
            currentLanguage === lang.id && styles.buttonActive,
          ]}
          onPress={() => handlePress(lang.id)}
          testID={`lang-${lang.id}`}
        >
          <ThemedText
            style={[
              styles.text,
              currentLanguage === lang.id && styles.textActive,
            ]}
          >
            {lang.label}
          </ThemedText>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.sm,
  },
  button: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: AppColors.primary,
    backgroundColor: "#fff",
  },
  buttonActive: {
    backgroundColor: AppColors.primary,
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
    color: AppColors.primary,
  },
  textActive: {
    color: "#fff",
  },
});
