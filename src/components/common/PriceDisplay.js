import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { THEME } from "../../constants/theme";

const PriceDisplay = ({ price, discountPercentage, size = "md", style }) => {
  const hasDiscount = discountPercentage > 0;
  const originalPrice = hasDiscount ? (price / (1 - discountPercentage / 100)).toFixed(2) : null;

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.price, styles[`${size}Price`]]}>₹{price.toFixed(2)}</Text>
      {hasDiscount && (
        <View style={styles.discountContainer}>
          <Text style={[styles.originalPrice, styles[`${size}OriginalPrice`]]}>
            ₹{originalPrice}
          </Text>
          <Text style={styles.discountText}>-{discountPercentage}%</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "baseline",
    flexWrap: "wrap",
  },
  price: {
    fontWeight: "bold",
    color: THEME.colors.text,
  },
  smPrice: { fontSize: 14 },
  mdPrice: { fontSize: 18 },
  lgPrice: { fontSize: 24 },
  
  discountContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: THEME.spacing.xs,
  },
  originalPrice: {
    textDecorationLine: "line-through",
    color: THEME.colors.textSecondary,
    marginRight: 4,
  },
  smOriginalPrice: { fontSize: 10 },
  mdOriginalPrice: { fontSize: 12 },
  lgOriginalPrice: { fontSize: 16 },
  
  discountText: {
    color: THEME.colors.secondary,
    fontWeight: "600",
    fontSize: 10,
  },
});

export default PriceDisplay;
