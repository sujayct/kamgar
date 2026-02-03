import React from "react";
import { StyleSheet, View, TextInput, TextInputProps } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";

interface InputFieldProps extends TextInputProps {
  label?: string;
  icon?: keyof typeof Feather.glyphMap;
  error?: string;
}

export function InputField({ label, icon, error, style, ...props }: InputFieldProps) {
  return (
    <View style={styles.container}>
      {label ? <ThemedText style={styles.label}>{label}</ThemedText> : null}
      <View style={[styles.inputContainer, error ? styles.inputError : null]}>
        {icon ? (
          <Feather name={icon} size={20} color={AppColors.textSecondary} style={styles.icon} />
        ) : null}
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={AppColors.textSecondary}
          {...props}
        />
      </View>
      {error ? <ThemedText style={styles.errorText}>{error}</ThemedText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: AppColors.border,
    paddingHorizontal: Spacing.lg,
    height: Spacing.inputHeight,
  },
  inputError: {
    borderColor: AppColors.error,
  },
  icon: {
    marginRight: Spacing.md,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: AppColors.textPrimary,
    height: "100%",
  },
  errorText: {
    fontSize: 14,
    color: AppColors.error,
  },
});
