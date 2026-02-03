import React from "react";
import { StyleSheet, View, Pressable, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { AppColors, Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { useApp } from "@/context/AppContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type RoleSelectionScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "RoleSelection"
>;
type RoleSelectionScreenRouteProp = RouteProp<RootStackParamList, "RoleSelection">;

interface RoleSelectionScreenProps {
  navigation: RoleSelectionScreenNavigationProp;
  route: RoleSelectionScreenRouteProp;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface RoleCardProps {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  description: string;
  color: string;
  onPress: () => void;
}

function RoleCard({ icon, title, description, color, onPress }: RoleCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.card, animatedStyle]}
    >
      <View style={[styles.iconContainer, { backgroundColor: color }]}>
        <Feather name={icon} size={48} color="#fff" />
      </View>
      <ThemedText style={styles.cardTitle}>{title}</ThemedText>
      <ThemedText style={styles.cardDescription}>{description}</ThemedText>
    </AnimatedPressable>
  );
}

export default function RoleSelectionScreen({
  navigation,
  route,
}: RoleSelectionScreenProps) {
  const insets = useSafeAreaInsets();
  const { t, login } = useApp();
  const { mobile } = route.params;

  const handleUserSelect = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await login(mobile, "user");
    navigation.replace("Main");
  };

  const handleWorkerSelect = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await login(mobile, "worker");
    navigation.replace("WorkerMain");
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + Spacing["3xl"], paddingBottom: insets.bottom + Spacing.xl },
      ]}
    >
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <ThemedText style={styles.title}>{t.selectRole}</ThemedText>
      </View>

      <View style={styles.content}>
        <RoleCard
          icon="search"
          title={t.iAmUser}
          description={t.farmer}
          color={AppColors.primary}
          onPress={handleUserSelect}
        />
        <RoleCard
          icon="briefcase"
          title={t.iAmWorker}
          description={t.availability}
          color={AppColors.secondary}
          onPress={handleWorkerSelect}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
    padding: Spacing.xl,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  logo: {
    width: 64,
    height: 64,
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: AppColors.textPrimary,
    textAlign: "center",
  },
  content: {
    flex: 1,
    gap: Spacing.xl,
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: BorderRadius.lg,
    padding: Spacing["2xl"],
    alignItems: "center",
    ...Shadows.medium,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: AppColors.textPrimary,
    marginBottom: Spacing.xs,
    textAlign: "center",
  },
  cardDescription: {
    fontSize: 16,
    color: AppColors.textSecondary,
    textAlign: "center",
  },
});
