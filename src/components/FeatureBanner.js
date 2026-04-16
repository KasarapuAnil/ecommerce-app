import React from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  ImageBackground, 
  Dimensions 
} from "react-native";
import { THEME } from "../constants/theme";
import CustomButton from "./common/CustomButton";

const { width } = Dimensions.get("window");

const FeatureBanner = () => {
  return (
    <View style={styles.wrapper}>
      <ImageBackground
        source={{ uri: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop" }}
        style={styles.container}
        imageStyle={styles.image}
      >
        <View style={styles.overlay}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>New Collection</Text>
          </View>
          <Text style={styles.title}>Redefine Your{"\n"}Style 2026</Text>
          <Text style={styles.subtitle}>Get up to 50% off on all items</Text>
          <CustomButton 
            title="Shop Now" 
            size="sm" 
            style={styles.button}
            onPress={() => {}} 
          />
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: THEME.spacing.md,
    marginTop: THEME.spacing.sm,
    marginBottom: THEME.spacing.lg,
  },
  container: {
    width: "100%",
    height: 180,
    borderRadius: THEME.borderRadius.lg,
    overflow: "hidden",
  },
  image: {
    borderRadius: THEME.borderRadius.lg,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: THEME.spacing.lg,
    justifyContent: "center",
  },
  badge: {
    backgroundColor: THEME.colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.sm,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  badgeText: {
    color: THEME.colors.white,
    fontSize: 10,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: THEME.colors.white,
    lineHeight: 28,
  },
  subtitle: {
    fontSize: 12,
    color: THEME.colors.white,
    opacity: 0.9,
    marginTop: 4,
    marginBottom: 12,
  },
  button: {
    width: 100,
    height: 36,
    borderRadius: THEME.borderRadius.md,
  },
});

export default FeatureBanner;
