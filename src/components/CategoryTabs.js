import React from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  View,
  Platform
} from "react-native";
import { THEME } from "../constants/theme";

const CategoryTabs = ({ categories, selectedCategory, onSelect }) => {
  return (
    <View style={styles.outerContainer}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            styles.tab,
            selectedCategory === "all" && styles.activeTab
          ]}
          onPress={() => onSelect("all")}
        >
          <Text style={[
            styles.tabText,
            selectedCategory === "all" && styles.activeTabText
          ]}>
            All Products
          </Text>
        </TouchableOpacity>

        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.slug || cat}
            activeOpacity={0.7}
            style={[
              styles.tab,
              selectedCategory === (cat.slug || cat) && styles.activeTab
            ]}
            onPress={() => onSelect(cat.slug || cat)}
          >
            <Text style={[
              styles.tabText,
              selectedCategory === (cat.slug || cat) && styles.activeTabText
            ]}>
              {cat.name || cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    backgroundColor: THEME.colors.background,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border + "50",
  },
  container: {
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.md,
    flexDirection: "row",
    alignItems: "center",
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: THEME.borderRadius.full,
    backgroundColor: THEME.colors.white,
    marginRight: THEME.spacing.sm,

    flexShrink: 0,
    ...Platform.select({
      ios: THEME.shadows.sm,
      android: { elevation: 2 },
      web: {
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        cursor: "pointer"
      }
    }),
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  activeTab: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
    ...Platform.select({
      web: { boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)" }
    })
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: THEME.colors.textSecondary,
    textTransform: "capitalize",
  },
  activeTabText: {
    color: THEME.colors.white,
  },
});

export default CategoryTabs;
