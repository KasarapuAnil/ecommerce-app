import React from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native";
import { THEME } from "../../constants/theme";

const CustomButton = ({ 
  title, 
  onPress, 
  variant = "primary", 
  size = "md", 
  loading = false, 
  disabled = false,
  style,
  textStyle 
}) => {
  const isOutline = variant === "outline";
  const isGhost = variant === "ghost";

  const buttonStyles = [
    styles.button,
    styles[`${variant}Button`],
    styles[`${size}Button`],
    disabled && styles.disabledButton,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`${variant}Text`],
    styles[`${size}Text`],
    disabled && styles.disabledText,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={isOutline || isGhost ? THEME.colors.primary : THEME.colors.white} />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: THEME.borderRadius.md,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  primaryButton: {
    backgroundColor: THEME.colors.primary,
  },
  secondaryButton: {
    backgroundColor: THEME.colors.secondary,
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: THEME.colors.primary,
  },
  ghostButton: {
    backgroundColor: "transparent",
  },
  disabledButton: {
    backgroundColor: THEME.colors.textMuted,
    borderColor: THEME.colors.textMuted,
  },
  smButton: {
    paddingVertical: THEME.spacing.xs,
    paddingHorizontal: THEME.spacing.sm,
  },
  mdButton: {
    paddingVertical: THEME.spacing.sm,
    paddingHorizontal: THEME.spacing.md,
  },
  lgButton: {
    paddingVertical: THEME.spacing.md,
    paddingHorizontal: THEME.spacing.lg,
  },
  text: {
    fontWeight: "600",
  },
  primaryText: {
    color: THEME.colors.white,
  },
  secondaryText: {
    color: THEME.colors.white,
  },
  outlineText: {
    color: THEME.colors.primary,
  },
  ghostText: {
    color: THEME.colors.primary,
  },
  disabledText: {
    color: THEME.colors.white,
  },
  smText: {
    fontSize: 12,
  },
  mdText: {
    fontSize: 14,
  },
  lgText: {
    fontSize: 16,
  },
});

export default CustomButton;
