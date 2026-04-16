import React from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Platform
} from "react-native";
import { THEME } from "../constants/theme";
import { Ionicons } from "@expo/vector-icons";

const SearchBar = ({
  value,
  onChangeText,
  placeholder = "Search products...",
  onFilterPress
}) => {
  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={THEME.colors.textMuted} />
          <TextInput
            style={styles.input}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            placeholderTextColor={THEME.colors.textMuted}
          />
          {value.length > 0 && (
            <TouchableOpacity onPress={() => onChangeText("")}>
              <Ionicons name="close-circle" size={18} color={THEME.colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.filterButton} onPress={onFilterPress}>
          <Ionicons name="options-outline" size={20} color={THEME.colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    backgroundColor: THEME.colors.background,
    paddingTop: THEME.spacing.sm,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: THEME.spacing.md,
    paddingBottom: THEME.spacing.sm,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.white,
    borderRadius: THEME.borderRadius.md,
    paddingHorizontal: THEME.spacing.sm,
    height: 44,
    ...Platform.select({
      web: { boxShadow: "0 2px 8px rgba(100, 116, 139, 0.05)" }
    }),
  },
  input: {
    flex: 1,
    marginLeft: THEME.spacing.sm,
    fontSize: 14,
    color: THEME.colors.text,
    outlineStyle: 'none',
  },
  filterButton: {
    marginLeft: THEME.spacing.sm,
    width: 44,
    height: 44,
    backgroundColor: THEME.colors.white,
    borderRadius: THEME.borderRadius.md,
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      web: { boxShadow: "0 2px 8px rgba(100, 116, 139, 0.05)" }
    }),
  },
});

export default SearchBar;
