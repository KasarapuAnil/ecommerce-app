import React from "react";
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  Image, 
  TouchableOpacity,
  SafeAreaView
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { 
  removeFromCart, 
  increaseQty, 
  decreaseQty 
} from "../src/store/cartSlice";
import { toggleFav } from "../src/store/favouritesSlice";
import { THEME } from "../src/constants/theme";
import CustomButton from "../src/components/common/CustomButton";
import PriceDisplay from "../src/components/common/PriceDisplay";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const favItemsCount = useSelector((state) => state.favourites.items.length);
  const dispatch = useDispatch();
  const router = useRouter();

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.thumbnail }} style={styles.itemImage} />
      
      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
        <PriceDisplay price={item.price} discountPercentage={0} size="sm" />
        
        <View style={styles.actionRow}>
          <View style={styles.qtyContainer}>
            <TouchableOpacity 
              onPress={() => dispatch(decreaseQty(item.id))}
              style={styles.qtyBtn}
            >
              <Ionicons name="remove" size={16} color={THEME.colors.text} />
            </TouchableOpacity>
            <Text style={styles.qtyText}>{item.quantity}</Text>
            <TouchableOpacity 
              onPress={() => dispatch(increaseQty(item.id))}
              style={styles.qtyBtn}
            >
              <Ionicons name="add" size={16} color={THEME.colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.sideActions}>
            <TouchableOpacity 
              onPress={() => dispatch(toggleFav(item))}
              style={styles.iconBtn}
            >
              <Ionicons name="heart-outline" size={20} color={THEME.colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => dispatch(removeFromCart(item.id))}
              style={styles.iconBtn}
            >
              <Ionicons name="trash-outline" size={20} color={THEME.colors.error} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Cart</Text>
        <View style={styles.badgeContainer}>
          <View style={styles.countBadge}>
            <Text style={styles.badgeText}>{totalItems} Items</Text>
          </View>
          <TouchableOpacity onPress={() => router.push("/favourites")} style={styles.favLink}>
            <Ionicons name="heart" size={16} color={THEME.colors.accent} />
            <Text style={styles.favLinkText}>{favItemsCount} Favorites</Text>
          </TouchableOpacity>
        </View>
      </View>

      {cartItems.length > 0 ? (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
          />

          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>₹{subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={[styles.summaryValue, { color: THEME.colors.secondary }]}>Free</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>₹{subtotal.toFixed(2)}</Text>
            </View>
            
            <CustomButton 
              title="Checkout Now" 
              style={styles.checkoutBtn}
              onPress={() => {}} 
            />
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={80} color={THEME.colors.border} />
          <Text style={styles.emptyText}>Your cart is empty</Text>
          <CustomButton 
            title="Start Shopping" 
            variant="outline"
            onPress={() => router.push("/")}
            style={styles.emptyBtn}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  header: {
    padding: THEME.spacing.md,
    backgroundColor: THEME.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: THEME.colors.text,
  },
  badgeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  countBadge: {
    backgroundColor: THEME.colors.primary + "15",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: THEME.colors.primary,
    fontSize: 12,
    fontWeight: "600",
  },
  favLink: {
    flexDirection: "row",
    alignItems: "center",
  },
  favLinkText: {
    marginLeft: 4,
    color: THEME.colors.textSecondary,
    fontSize: 12,
  },
  listContent: {
    padding: THEME.spacing.md,
  },
  cartItem: {
    flexDirection: "row",
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.borderRadius.lg,
    padding: 12,
    marginBottom: THEME.spacing.md,
    ...THEME.shadows.sm,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: THEME.borderRadius.md,
    backgroundColor: THEME.colors.background,
  },
  itemInfo: {
    flex: 1,
    marginLeft: THEME.spacing.md,
    justifyContent: "space-between",
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: THEME.colors.text,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  qtyContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background,
    borderRadius: THEME.borderRadius.sm,
    padding: 2,
  },
  qtyBtn: {
    padding: 4,
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: {
    paddingHorizontal: 12,
    fontWeight: "600",
    fontSize: 14,
  },
  sideActions: {
    flexDirection: "row",
  },
  iconBtn: {
    marginLeft: 12,
    padding: 4,
  },
  summaryCard: {
    backgroundColor: THEME.colors.surface,
    padding: THEME.spacing.lg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    ...THEME.shadows.lg,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryLabel: {
    color: THEME.colors.textSecondary,
    fontSize: 14,
  },
  summaryValue: {
    color: THEME.colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: THEME.colors.text,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: THEME.colors.primary,
  },
  checkoutBtn: {
    marginTop: THEME.spacing.lg,
    height: 56,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: THEME.spacing.xl,
  },
  emptyText: {
    fontSize: 18,
    color: THEME.colors.textMuted,
    marginTop: 16,
    marginBottom: 24,
  },
  emptyBtn: {
    width: 200,
  }
});
