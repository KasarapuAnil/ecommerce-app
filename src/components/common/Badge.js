import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { THEME } from "../../constants/theme";

const Badge = ({ text, type = "primary", style, textStyle }) => {
  return (
    <View style={[styles.badge, styles[`${type}Badge`], style]}>
      <Text style={[styles.text, styles[`${type}Text`], textStyle]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: THEME.borderRadius.sm,
    alignSelf: "flex-start",
  },
  primaryBadge: {
    backgroundColor: THEME.colors.primary + "15",
  },
  secondaryBadge: {
    backgroundColor: THEME.colors.secondary + "15",
  },
  accentBadge: {
    backgroundColor: THEME.colors.accent + "15",
  },
  errorBadge: {
    backgroundColor: THEME.colors.error + "15",
  },
  text: {
    fontSize: 10,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  primaryText: {
    color: THEME.colors.primary,
  },
  secondaryText: {
    color: THEME.colors.secondary,
  },
  accentText: {
    color: THEME.colors.accent,
  },
  errorText: {
    color: THEME.colors.error,
  },
});

export default Badge;
