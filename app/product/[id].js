import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  ActivityIndicator, 
  TouchableOpacity,
  SafeAreaView
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { getProductDetails } from "../../src/api/productApi";
import { addToCart } from "../../src/store/cartSlice";
import { toggleFav } from "../../src/store/favouritesSlice";
import ImageCarousel from "../../src/components/ImageCarousel";
import { THEME } from "../../src/constants/theme";
import PriceDisplay from "../../src/components/common/PriceDisplay";
import Badge from "../../src/components/common/Badge";
import CustomButton from "../../src/components/common/CustomButton";
import { Ionicons } from "@expo/vector-icons";
import { showToast } from "../../src/store/uiSlice";

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFullDesc, setShowFullDesc] = useState(false);
  
  const dispatch = useDispatch();
  const router = useRouter();
  const isFav = useSelector((state) => 
    state.favourites.items.some((i) => i.id === Number(id))
  );

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const fetchDetails = async () => {
    try {
      const res = await getProductDetails(id);
      setProduct(res.data);
    } catch (e) {
      console.error("Details error:", e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={THEME.colors.primary} />
      </View>
    );
  }

  if (!product) return null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageCarousel images={product.images} />
        
        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text style={styles.brand}>{product.brand}</Text>
            <TouchableOpacity onPress={() => {
              dispatch(toggleFav(product));
              dispatch(showToast({ 
                message: isFav ? "Removed from favourites" : "Added to favourites",
                type: isFav ? "info" : "success"
              }));
            }}>
              <Ionicons 
                name={isFav ? "heart" : "heart-outline"} 
                size={28} 
                color={isFav ? THEME.colors.accent : THEME.colors.textSecondary} 
              />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.title}>{product.title}</Text>
          
          <View style={styles.metaRow}>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={16} color={THEME.colors.rating} />
              <Text style={styles.ratingText}>{product.rating}</Text>
            </View>
            <Text style={styles.stockText}>
              {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
            </Text>
          </View>

          <PriceDisplay 
            price={product.price} 
            discountPercentage={product.discountPercentage} 
            size="lg"
            style={styles.priceContainer}
          />

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text 
              style={styles.description} 
              numberOfLines={showFullDesc ? undefined : 3}
            >
              {product.description}
            </Text>
            <TouchableOpacity onPress={() => setShowFullDesc(!showFullDesc)}>
              <Text style={styles.readMore}>
                {showFullDesc ? "Read Less" : "Read More"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Ionicons name="shield-checkmark-outline" size={20} color={THEME.colors.primary} />
              <Text style={styles.infoLabel}>Warranty</Text>
              <Text style={styles.infoValue}>{product.warrantyInformation}</Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="refresh-outline" size={20} color={THEME.colors.primary} />
              <Text style={styles.infoLabel}>Returns</Text>
              <Text style={styles.infoValue}>{product.returnPolicy}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Customer Reviews</Text>
            {product.reviews?.map((review, index) => (
              <View key={index} style={styles.reviewItem}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewerName}>{review.reviewerName}</Text>
                  <View style={styles.reviewRating}>
                    {[...Array(5)].map((_, i) => (
                      <Ionicons 
                        key={i} 
                        name="star" 
                        size={12} 
                        color={i < review.rating ? THEME.colors.rating : THEME.colors.border} 
                      />
                    ))}
                  </View>
                </View>
                <Text style={styles.reviewComment}>{review.comment}</Text>
                <Text style={styles.reviewDate}>
                  {new Date(review.date).toLocaleDateString()}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <CustomButton 
          title="Add to Cart" 
          onPress={() => {
            dispatch(addToCart(product));
            dispatch(showToast({ 
              message: "Added to cart successfully!",
              type: "success"
            }));
          }}
          disabled={product.stock === 0}
          style={styles.cartButton}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.surface,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    padding: THEME.spacing.md,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: {
    fontSize: 14,
    color: THEME.colors.primary,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: THEME.colors.text,
    marginTop: 4,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },
  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.sm,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 4,
  },
  stockText: {
    marginLeft: 12,
    fontSize: 14,
    color: THEME.colors.secondary,
    fontWeight: "600",
  },
  priceContainer: {
    marginVertical: THEME.spacing.lg,
  },
  section: {
    marginBottom: THEME.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    paddingTop: THEME.spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: THEME.colors.text,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: THEME.colors.textSecondary,
    lineHeight: 22,
  },
  readMore: {
    color: THEME.colors.primary,
    fontWeight: "600",
    marginTop: 4,
  },
  infoGrid: {
    flexDirection: "row",
    marginBottom: THEME.spacing.lg,
  },
  infoItem: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    padding: 12,
    borderRadius: THEME.borderRadius.md,
    marginRight: 8,
    alignItems: "center",
  },
  infoLabel: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 4,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
    color: THEME.colors.text,
  },
  reviewItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  reviewerName: {
    fontWeight: "bold",
    fontSize: 14,
  },
  reviewRating: {
    flexDirection: "row",
  },
  reviewComment: {
    fontSize: 14,
    color: THEME.colors.textSecondary,
  },
  reviewDate: {
    fontSize: 10,
    color: THEME.colors.textMuted,
    marginTop: 4,
  },
  footer: {
    padding: THEME.spacing.md,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    backgroundColor: THEME.colors.surface,
  },
  cartButton: {
    height: 56,
  }
});
