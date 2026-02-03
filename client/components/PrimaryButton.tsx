import React from "react";
import { StyleSheet, Pressable, ViewStyle, StyleProp, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";

interface PrimaryButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  loading?: boolean;
  icon?: keyof typeof Feather.glyphMap;
  variant?: "primary" | "secondary" | "outline";
  size?: "medium" | "large";
  testID?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function PrimaryButton({
  onPress,
  children,
  style,
  disabled = false,
  loading = false,
  icon,
  variant = "primary",
  size = "medium",
  testID,
}: PrimaryButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (!disabled && !loading) {
      scale.value = withSpring(0.97, { damping: 15, stiffness: 150 });
    }
  };

  const handlePressOut = () => {
    if (!disabled && !loading) {
      scale.value = withSpring(1, { damping: 15, stiffness: 150 });
    }
  };

  const handlePress = () => {
    if (!disabled && !loading) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onPress?.();
    }
  };

  const getBackgroundColor = () => {
    if (disabled) return "#cccccc";
    switch (variant) {
      case "secondary":
        return AppColors.secondary;
      case "outline":
        return "transparent";
      default:
        return AppColors.primary;
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case "outline":
        return AppColors.primary;
      default:
        return "#ffffff";
    }
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      style={[
        styles.button,
        size === "large" && styles.buttonLarge,
        variant === "outline" && styles.buttonOutline,
        { backgroundColor: getBackgroundColor() },
        style,
        animatedStyle,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <>
          {icon ? (
            <Feather name={icon} size={size === "large" ? 24 : 20} color={getTextColor()} />
          ) : null}
          <ThemedText
            style={[
              styles.text,
              size === "large" && styles.textLarge,
              { color: getTextColor() },
            ]}
          >
            {children}
          </ThemedText>
        </>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xl,
  },
  buttonLarge: {
    height: Spacing.largeButtonHeight,
    paddingHorizontal: Spacing["2xl"],
  },
  buttonOutline: {
    borderWidth: 2,
    borderColor: AppColors.primary,
  },
  text: {
    fontSize: 18,
    fontWeight: "600",
  },
  textLarge: {
    fontSize: 20,
  },
});
