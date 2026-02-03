import React, { useState } from "react";
import { StyleSheet, View, FlatList, Image, Linking, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { WorkerCard } from "@/components/WorkerCard";
import { CategoryCard } from "@/components/CategoryCard";
import { InputField } from "@/components/InputField";
import { AppColors, Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { useApp, WorkerProfile } from "@/context/AppContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type FindWorkersNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const CATEGORIES = [
  { id: "all", icon: "grid" as const },
  { id: "farming", icon: "sun" as const },
  { id: "housekeeping", icon: "home" as const },
  { id: "electrician", icon: "zap" as const },
  { id: "plumber", icon: "tool" as const },
  { id: "painter", icon: "edit-3" as const },
];

export default function FindWorkersScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<FindWorkersNavigationProp>();
  const { t, workers } = useApp();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  const getCategoryName = (id: string) => {
    const map: Record<string, string> = {
      all: t.all,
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

  const filteredWorkers = workers.filter((worker) => {
    const matchesCategory =
      selectedCategory === "all" || worker.skills.includes(selectedCategory);
    const matchesSearch =
      !searchQuery ||
      worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.village.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const availableWorkers = filteredWorkers.filter((w) => w.status === "available");
  const busyWorkers = filteredWorkers.filter((w) => w.status !== "available");

  const handleCall = (worker: WorkerProfile) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Linking.openURL(`tel:${worker.mobile}`);
  };

  const handleChat = (worker: WorkerProfile) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate("Chat", { workerId: worker.id });
  };

  const handleWorkerPress = (worker: WorkerProfile) => {
    navigation.navigate("WorkerDetail", { workerId: worker.id });
  };

  const renderMapView = () => (
    <View style={styles.mapContainer}>
      <View style={styles.mapPlaceholder}>
        <Feather name="map" size={48} color={AppColors.textSecondary} />
        <ThemedText style={styles.mapText}>{t.mapView}</ThemedText>
        <ThemedText style={styles.mapSubtext}>
          {filteredWorkers.length} {t.nearbyWorkers}
        </ThemedText>
      </View>
      <View style={styles.mapWorkersList}>
        {availableWorkers.slice(0, 3).map((worker) => (
          <Pressable
            key={worker.id}
            style={styles.mapWorkerChip}
            onPress={() => handleWorkerPress(worker)}
          >
            <View style={styles.mapWorkerAvatar}>
              <ThemedText style={styles.mapWorkerAvatarText}>
                {worker.name.charAt(0)}
              </ThemedText>
            </View>
            <View style={styles.mapWorkerInfo}>
              <ThemedText style={styles.mapWorkerName} numberOfLines={1}>
                {worker.name}
              </ThemedText>
              <ThemedText style={styles.mapWorkerVillage} numberOfLines={1}>
                {worker.village}
              </ThemedText>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={require("../../assets/images/empty-workers.png")}
        style={styles.emptyImage}
        resizeMode="contain"
      />
      <ThemedText style={styles.emptyText}>{t.noWorkersFound}</ThemedText>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing.xl,
          paddingHorizontal: Spacing.lg,
          flexGrow: 1,
        }}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        ListHeaderComponent={
          <View style={styles.header}>
            <InputField
              placeholder={t.findWorkers}
              icon="search"
              value={searchQuery}
              onChangeText={setSearchQuery}
              testID="input-search"
            />

            <View style={styles.viewToggle}>
              <Pressable
                style={[styles.viewButton, viewMode === "list" && styles.viewButtonActive]}
                onPress={() => setViewMode("list")}
              >
                <Feather
                  name="list"
                  size={20}
                  color={viewMode === "list" ? "#fff" : AppColors.textSecondary}
                />
                <ThemedText
                  style={[
                    styles.viewButtonText,
                    viewMode === "list" && styles.viewButtonTextActive,
                  ]}
                >
                  {t.listView}
                </ThemedText>
              </Pressable>
              <Pressable
                style={[styles.viewButton, viewMode === "map" && styles.viewButtonActive]}
                onPress={() => setViewMode("map")}
              >
                <Feather
                  name="map"
                  size={20}
                  color={viewMode === "map" ? "#fff" : AppColors.textSecondary}
                />
                <ThemedText
                  style={[
                    styles.viewButtonText,
                    viewMode === "map" && styles.viewButtonTextActive,
                  ]}
                >
                  {t.mapView}
                </ThemedText>
              </Pressable>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryList}
            >
              {CATEGORIES.map((item) => (
                <CategoryCard
                  key={item.id}
                  icon={item.icon}
                  name={getCategoryName(item.id)}
                  selected={selectedCategory === item.id}
                  onPress={() => setSelectedCategory(item.id)}
                  compact
                />
              ))}
            </ScrollView>

            {viewMode === "map" ? renderMapView() : null}

            <View style={styles.sectionHeader}>
              <ThemedText style={styles.sectionTitle}>
                {t.nearbyWorkers}
              </ThemedText>
              <View style={styles.countBadge}>
                <ThemedText style={styles.countText}>
                  {availableWorkers.length} {t.available}
                </ThemedText>
              </View>
            </View>
          </View>
        }
        data={viewMode === "list" ? filteredWorkers : []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <WorkerCard
            worker={item}
            onPress={() => handleWorkerPress(item)}
            onCall={() => handleCall(item)}
            onChat={() => handleChat(item)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={viewMode === "list" ? renderEmptyState : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.surface,
  },
  list: {
    flex: 1,
  },
  header: {
    gap: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  viewToggle: {
    flexDirection: "row",
    backgroundColor: AppColors.background,
    borderRadius: BorderRadius.md,
    padding: 4,
  },
  viewButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  viewButtonActive: {
    backgroundColor: AppColors.primary,
  },
  viewButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: AppColors.textSecondary,
  },
  viewButtonTextActive: {
    color: "#fff",
  },
  categoryList: {
    gap: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  mapContainer: {
    backgroundColor: AppColors.background,
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  mapPlaceholder: {
    height: 180,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e8f5e9",
  },
  mapText: {
    fontSize: 18,
    fontWeight: "600",
    color: AppColors.textSecondary,
    marginTop: Spacing.sm,
  },
  mapSubtext: {
    fontSize: 14,
    color: AppColors.textSecondary,
    marginTop: Spacing.xs,
  },
  mapWorkersList: {
    flexDirection: "row",
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  mapWorkerChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    gap: Spacing.sm,
    flex: 1,
    ...Shadows.small,
  },
  mapWorkerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: AppColors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  mapWorkerAvatarText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#fff",
  },
  mapWorkerInfo: {
    flex: 1,
  },
  mapWorkerName: {
    fontSize: 12,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  mapWorkerVillage: {
    fontSize: 10,
    color: AppColors.textSecondary,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: AppColors.textPrimary,
  },
  countBadge: {
    backgroundColor: "#e8f5e9",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  countText: {
    fontSize: 12,
    fontWeight: "600",
    color: AppColors.primary,
  },
  separator: {
    height: Spacing.md,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["5xl"],
  },
  emptyImage: {
    width: 200,
    height: 200,
    marginBottom: Spacing.xl,
    opacity: 0.8,
  },
  emptyText: {
    fontSize: 18,
    color: AppColors.textSecondary,
    textAlign: "center",
  },
});
