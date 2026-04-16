export const COLORS = {
  primary: "#6366f1", // Indigo 500
  primaryLight: "#818cf8",
  primaryDark: "#4338ca",
  secondary: "#10b981", // Emerald 500
  accent: "#f43f5e", // Rose 500
  background: "#f8fafc", // Slate 50
  surface: "#ffffff",
  text: "#0f172a", // Slate 900
  textSecondary: "#475569", // Slate 600
  textMuted: "#94a3b8", // Slate 400
  border: "#e2e8f0", // Slate 200
  error: "#ef4444",
  warning: "#f59e0b",
  rating: "#f59e0b", // Amber 500
  white: "#ffffff",
  black: "#000000",
  glass: "rgba(255, 255, 255, 0.8)",
};

export const GRADIENTS = {
  primary: ["#6366f1", "#4f46e5"],
  secondary: ["#10b981", "#059669"],
  dark: ["#1e293b", "#0f172a"],
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const BORDER_RADIUS = {
  sm: 6,
  md: 12,
  lg: 20,
  xl: 28,
  full: 9999,
};

export const SHADOWS = {
  sm: {
    shadowColor: "#64748b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: "#64748b",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 5,
  },
  lg: {
    shadowColor: "#64748b",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 10,
  },
};

export const THEME = {
  colors: COLORS,
  gradients: GRADIENTS,
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
  shadows: SHADOWS,
};

export default THEME;
