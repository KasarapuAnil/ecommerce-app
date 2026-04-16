import React from "react";
import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "../constants/theme";

const RatingStars = ({ rating, size = 12 }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <View style={styles.container}>
      {[...Array(5)].map((_, i) => {
        let name = "star-outline";
        if (i < fullStars) {
          name = "star";
        } else if (i === fullStars && hasHalfStar) {
          name = "star-half";
        }

        return (
          <Ionicons 
            key={i} 
            name={name} 
            size={size} 
            color={THEME.colors.rating} 
            style={styles.star}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  star: {
    marginRight: 1,
  },
});

export default RatingStars;
