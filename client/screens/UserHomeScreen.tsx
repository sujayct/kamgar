import React, { useState, useEffect } from "react";
import { StyleSheet, View, Pressable, Platform, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Location from "expo-location";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { InputField } from "@/components/InputField";
import { CategoryCard } from "@/components/CategoryCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { AppColors, Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { useApp } from "@/context/AppContext";

const CATEGORIES = [
  { id: "farming", icon: "sun" as const },
  { id: "housekeeping", icon: "home" as const },
  { id: "painter", icon: "edit-3" as const },
  { id: "electrician", icon: "zap" as const },
  { id: "plumber", icon: "tool" as const },
  { id: "tractorDriver", icon: "truck" as const },
  { id: "machineOperator", icon: "settings" as const },
  { id: "other", icon: "more-horizontal" as const },
];

export default function UserHomeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { t, user, addJob, updateUser } = useApp();

  const [village, setVillage] = useState(user?.village || "");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [workType, setWorkType] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [numWorkers, setNumWorkers] = useState("1");
  const [wage, setWage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [locationDetected, setLocationDetected] = useState(false);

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

  const handleGetLocation = async () => {
    setGettingLocation(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        if (Platform.OS !== "web") {
          Alert.alert("Permission Denied", "Location permission is required");
        }
        setGettingLocation(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const [address] = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (address) {
        const locationName = address.city || address.subregion || address.region || "";
        setVillage(locationName);
        setLocationDetected(true);
        await updateUser({ village: locationName });
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error) {
      console.log("Location error:", error);
    } finally {
      setGettingLocation(false);
    }
  };

  const handlePost = async () => {
    if (!selectedCategory || !workType || !date || !village || !wage) return;

    setLoading(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    await addJob({
      userId: user?.id || "",
      category: selectedCategory,
      workType,
      date,
      duration,
      numWorkers: parseInt(numWorkers) || 1,
      expectedWage: parseInt(wage) || 0,
      village,
    });

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setSelectedCategory(null);
      setWorkType("");
      setDate("");
      setDuration("");
      setNumWorkers("1");
      setWage("");
      setLoading(false);
    }, 2000);
  };

  const canPost = selectedCategory && workType && date && village && wage;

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
      {showSuccess ? (
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Feather name="check-circle" size={64} color={AppColors.primary} />
          </View>
          <ThemedText style={styles.successText}>{t.postRequirement}</ThemedText>
          <ThemedText style={styles.successSubtext}>{t.workerConfirmed}</ThemedText>
        </View>
      ) : (
        <>
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>{t.selectLocation}</ThemedText>
            <View style={styles.locationContainer}>
              <Pressable
                style={[styles.gpsButton, gettingLocation && styles.gpsButtonLoading]}
                onPress={handleGetLocation}
                disabled={gettingLocation}
                testID="button-gps"
              >
                <Feather
                  name={locationDetected ? "check-circle" : "navigation"}
                  size={20}
                  color={locationDetected ? AppColors.primary : AppColors.secondary}
                />
                <ThemedText
                  style={[
                    styles.gpsText,
                    locationDetected && styles.gpsTextSuccess,
                  ]}
                >
                  {gettingLocation
                    ? t.gettingLocation
                    : locationDetected
                    ? t.locationDetected
                    : t.useGps}
                </ThemedText>
              </Pressable>
            </View>
            <InputField
              placeholder={t.enterVillage}
              icon="map-pin"
              value={village}
              onChangeText={setVillage}
              testID="input-village"
            />
          </View>

          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>{t.selectCategory}</ThemedText>
            <View style={styles.categoryGrid}>
              {CATEGORIES.map((cat) => (
                <CategoryCard
                  key={cat.id}
                  icon={cat.icon}
                  name={getCategoryName(cat.id)}
                  selected={selectedCategory === cat.id}
                  onPress={() => setSelectedCategory(cat.id)}
                />
              ))}
            </View>
          </View>

          {selectedCategory ? (
            <View style={styles.section}>
              <ThemedText style={styles.sectionTitle}>{t.workDetails}</ThemedText>
              <View style={styles.formSection}>
                <InputField
                  label={t.workType}
                  placeholder={t.workType}
                  value={workType}
                  onChangeText={setWorkType}
                  testID="input-work-type"
                />
                <InputField
                  label={t.date}
                  placeholder="DD/MM/YYYY"
                  value={date}
                  onChangeText={setDate}
                  testID="input-date"
                />
                <InputField
                  label={t.duration}
                  placeholder="1 day"
                  value={duration}
                  onChangeText={setDuration}
                  testID="input-duration"
                />
                <View style={styles.row}>
                  <View style={styles.halfInput}>
                    <InputField
                      label={t.numWorkers}
                      placeholder="1"
                      keyboardType="number-pad"
                      value={numWorkers}
                      onChangeText={setNumWorkers}
                      testID="input-workers"
                    />
                  </View>
                  <View style={styles.halfInput}>
                    <InputField
                      label={`${t.expectedWage} (₹)`}
                      placeholder="500"
                      keyboardType="number-pad"
                      value={wage}
                      onChangeText={setWage}
                      testID="input-wage"
                    />
                  </View>
                </View>
              </View>
            </View>
          ) : null}

          <View style={styles.buttonContainer}>
            <PrimaryButton
              onPress={handlePost}
              icon="send"
              size="large"
              disabled={!canPost}
              loading={loading}
              testID="button-post"
            >
              {t.postRequirement}
            </PrimaryButton>
          </View>
        </>
      )}
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.surface,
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
  locationContainer: {
    marginBottom: Spacing.md,
  },
  gpsButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    backgroundColor: "#fff3e0",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
    alignSelf: "flex-start",
    ...Shadows.small,
  },
  gpsButtonLoading: {
    opacity: 0.7,
  },
  gpsText: {
    color: AppColors.secondary,
    fontWeight: "600",
    fontSize: 14,
  },
  gpsTextSuccess: {
    color: AppColors.primary,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    justifyContent: "space-between",
  },
  formSection: {
    gap: Spacing.lg,
  },
  row: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  halfInput: {
    flex: 1,
  },
  buttonContainer: {
    marginTop: Spacing.lg,
  },
  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["5xl"],
  },
  successIcon: {
    marginBottom: Spacing.xl,
  },
  successText: {
    fontSize: 24,
    fontWeight: "700",
    color: AppColors.primary,
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  successSubtext: {
    fontSize: 16,
    color: AppColors.textSecondary,
    textAlign: "center",
  },
});
