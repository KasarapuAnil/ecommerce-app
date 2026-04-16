import React, { useEffect } from "react";
import { StyleSheet, Text, View, Platform } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withSequence
} from "react-native-reanimated";
import { useSelector, useDispatch } from "react-redux";
import { hideToast } from "../../store/uiSlice";
import { THEME } from "../../constants/theme";
import { Ionicons } from "@expo/vector-icons";

const Toast = () => {
  const { visible, message, type } = useSelector((state) => state.ui.toast);
  const dispatch = useDispatch();

  const translateY = useSharedValue(100);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {

      translateY.value = withSequence(
        withSpring(0, { damping: 15 }),
        withDelay(2000, withSpring(100, { damping: 15 }))
      );
      opacity.value = withSequence(
        withSpring(1, { damping: 15 }),
        withDelay(2000, withSpring(0, { damping: 15 }))
      );


      const timer = setTimeout(() => {
        dispatch(hideToast());
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  if (!visible && opacity.value === 0) return null;

  const getIcon = () => {
    switch (type) {
      case "success": return "checkmark-circle";
      case "error": return "alert-circle";
      case "info": return "information-circle";
      default: return "checkmark-circle";
    }
  };

  const getColor = () => {
    switch (type) {
      case "success": return THEME.colors.secondary;
      case "error": return THEME.colors.error;
      case "info": return THEME.colors.primary;
      default: return THEME.colors.secondary;
    }
  };

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <View style={[styles.toast, { borderLeftColor: getColor() }]}>
        <Ionicons name={getIcon()} size={20} color={getColor()} />
        <Text style={styles.message} numberOfLines={2}>
          {message}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 9999,
    pointerEvents: "none",
  },
  toast: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.white,
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
    borderRadius: THEME.borderRadius.md,
    width: "85%",
    maxWidth: 400,
    borderLeftWidth: 4,
    ...Platform.select({
      ios: THEME.shadows.md,
      android: { elevation: 5 },
      web: { boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }
    }),
  },
  message: {
    marginLeft: THEME.spacing.sm,
    fontSize: 14,
    fontWeight: "600",
    color: THEME.colors.text,
    flex: 1,
  },
});

export default Toast;
