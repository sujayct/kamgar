import React from "react";
import { StyleSheet, Pressable, View, StyleProp, ViewStyle } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, BorderRadius, Spacing } from "@/constants/theme";

interface CategoryCardProps {
  icon: keyof typeof Feather.glyphMap;
  name: string;
  selected?: boolean;
  onPress?: () => void;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function CategoryCard({ icon, name, selected, onPress, compact, style }: CategoryCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  if (compact) {
    return (
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.compactCard,
          selected && styles.compactCardSelected,
          animatedStyle,
          style,
        ]}
      >
        <Feather
          name={icon}
          size={20}
          color={selected ? "#fff" : AppColors.primary}
        />
        <ThemedText
          style={[styles.compactName, selected && styles.compactNameSelected]}
          numberOfLines={1}
        >
          {name}
        </ThemedText>
      </AnimatedPressable>
    );
  }

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        selected && styles.cardSelected,
        animatedStyle,
        style,
      ]}
    >
      <View style={[styles.iconContainer, selected && styles.iconContainerSelected]}>
        <Feather
          name={icon}
          size={32}
          color={selected ? "#fff" : AppColors.primary}
        />
      </View>
      <ThemedText
        style={[styles.name, selected && styles.nameSelected]}
        numberOfLines={2}
      >
        {name}
      </ThemedText>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "transparent",
    minHeight: 120,
    width: "48%",
  },
  cardSelected: {
    borderColor: AppColors.primary,
    backgroundColor: "#e8f5e9",
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#e8f5e9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  iconContainerSelected: {
    backgroundColor: AppColors.primary,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    color: AppColors.textPrimary,
  },
  nameSelected: {
    color: AppColors.primary,
  },
  compactCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    backgroundColor: "#f9f9f9",
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderWidth: 2,
    borderColor: "transparent",
  },
  compactCardSelected: {
    backgroundColor: AppColors.primary,
    borderColor: AppColors.primary,
  },
  compactName: {
    fontSize: 14,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  compactNameSelected: {
    color: "#fff",
  },
});
