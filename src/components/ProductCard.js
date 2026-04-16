import React from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image,
  Platform
} from "react-native";
import { THEME } from "../constants/theme";
import Badge from "./common/Badge";
import PriceDisplay from "./common/PriceDisplay";
import RatingStars from "./RatingStars";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { toggleFav } from "../store/favouritesSlice";
import { addToCart } from "../store/cartSlice";
import { showToast } from "../store/uiSlice";

const ProductCard = ({ item, onPress }) => {
  const dispatch = useDispatch();
  const isFav = useSelector((state) => 
    state.favourites.items.some((i) => i.id === item.id)
  );

  const handleToggleFav = (e) => {
    dispatch(toggleFav(item));
    dispatch(showToast({ 
      message: isFav ? "Removed from favourites" : "Added to favourites",
      type: isFav ? "info" : "success"
    }));
  };

  const handleQuickAdd = () => {
    dispatch(addToCart(item));
    dispatch(showToast({ 
      message: "Added to cart successfully!",
      type: "success"
    }));
  };

  return (
    <TouchableOpacity 
      activeOpacity={0.8} 
      style={styles.container} 
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: item.thumbnail }} 
          style={styles.image} 
          resizeMode="cover"
        />
        <TouchableOpacity 
          style={styles.favButton} 
          onPress={handleToggleFav}
        >
          <Ionicons 
            name={isFav ? "heart" : "heart-outline"} 
            size={18} 
            color={isFav ? THEME.colors.accent : THEME.colors.textSecondary} 
          />
        </TouchableOpacity>
        {item.discountPercentage > 10 && (
          <View style={styles.saleContainer}>
            <Text style={styles.saleText}>-{Math.round(item.discountPercentage)}%</Text>
          </View>
        )}
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.category} numberOfLines={1}>
          {item.category}
        </Text>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        
        <View style={styles.ratingRow}>
          <RatingStars rating={item.rating} size={10} />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>

        <View style={styles.footer}>
          <PriceDisplay 
            price={item.price} 
            discountPercentage={item.discountPercentage} 
            size="sm"
          />
          <TouchableOpacity style={styles.addButton} onPress={handleQuickAdd}>
            <Ionicons name="add" size={16} color={THEME.colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: THEME.colors.white,
    borderRadius: THEME.borderRadius.md,
    overflow: "hidden",
    marginBottom: THEME.spacing.md,
    flex: 1,
    marginHorizontal: THEME.spacing.sm,
    marginVertical: THEME.spacing.sm,
    ...Platform.select({
      ios: THEME.shadows.sm,
      android: { elevation: 3 },
      web: { 
        boxShadow: "0 4px 20px rgba(100, 116, 139, 0.08)",
        transition: "transform 0.2s ease",
        ":hover": { transform: "translateY(-4px)" }
      }
    }),
  },
  imageContainer: {
    height: 140,
    width: "100%",
    backgroundColor: "#f8fafc",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  favButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: THEME.colors.white,
    padding: 6,
    borderRadius: 20,
    ...Platform.select({
      web: { boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }
    })
  },
  saleContainer: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: THEME.colors.accent,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  saleText: {
    color: THEME.colors.white,
    fontSize: 10,
    fontWeight: "bold",
  },
  infoContainer: {
    padding: THEME.spacing.sm,
  },
  category: {
    fontSize: 10,
    textTransform: "uppercase",
    color: THEME.colors.textMuted,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: THEME.colors.text,
    marginTop: 2,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: "600",
    marginLeft: 4,
    color: THEME.colors.textSecondary,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 4,
  },
  addButton: {
    backgroundColor: THEME.colors.primary,
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ProductCard;
