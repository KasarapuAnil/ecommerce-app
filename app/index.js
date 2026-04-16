import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
  SafeAreaView,
  StatusBar,
  Platform,
  useWindowDimensions,
} from "react-native";
import { useDispatch } from "react-redux";
import { useRouter } from "expo-router";
import {
  getProducts,
  getCategories,
  getProductsByCategory,
  searchProducts,
} from "../src/api/productApi";
import ProductCard from "../src/components/ProductCard";
import SearchBar from "../src/components/SearchBar";
import CategoryTabs from "../src/components/CategoryTabs";
import FeatureBanner from "../src/components/FeatureBanner";
import { THEME } from "../src/constants/theme";
import { loadCart } from "../src/store/cartSlice";
import { loadFavourites } from "../src/store/favouritesSlice";

const LIMIT = 10;

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [sortOrder, setSortOrder] = useState("default"); // default, low-high, high-low, rating

  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadCart());
    dispatch(loadFavourites());
    fetchCategories();
  }, []);

  useEffect(() => {
    setSkip(0);
    setProducts([]);
    setHasMore(true);
    loadInitialProducts();
  }, [selectedCategory, search]);

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (e) {
      console.error("Categories error:", e);
    }
  };

  const loadInitialProducts = async () => {
    setLoading(true);
    try {
      let res;
      if (search) {
        res = await searchProducts(search, LIMIT, 0);
      } else if (selectedCategory === "all") {
        res = await getProducts(LIMIT, 0);
        console.log(res.data.products);
      } else {
        res = await getProductsByCategory(selectedCategory, LIMIT, 0);
      }

      let newProducts = res.data.products;
      setProducts(sortProducts(newProducts, sortOrder));
      setHasMore(newProducts.length === LIMIT);
      setSkip(LIMIT);
    } catch (e) {
      console.error("Products error:", e);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreProducts = async () => {
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);
    try {
      let res;
      if (search) {
        res = await searchProducts(search, LIMIT, skip);
      } else if (selectedCategory === "all") {
        res = await getProducts(LIMIT, skip);
      } else {
        res = await getProductsByCategory(selectedCategory, LIMIT, skip);
      }

      const newProducts = res.data.products;
      if (newProducts.length > 0) {
        setProducts((prev) =>
          sortProducts([...prev, ...newProducts], sortOrder),
        );
        setSkip(skip + LIMIT);
      }
      setHasMore(newProducts.length === LIMIT);
    } catch (e) {
      console.error("Load more error:", e);
    } finally {
      setLoadingMore(false);
    }
  };

  const sortProducts = (list, order) => {
    const newList = [...list];
    if (order === "low-high") return newList.sort((a, b) => a.price - b.price);
    if (order === "high-low") return newList.sort((a, b) => b.price - a.price);
    if (order === "rating") return newList.sort((a, b) => b.rating - a.rating);
    return newList;
  };

  useEffect(() => {
    setProducts((prev) => sortProducts(prev, sortOrder));
  }, [sortOrder]);

  const toggleSort = () => {
    const orders = ["default", "low-high", "high-low", "rating"];
    const nextIndex = (orders.indexOf(sortOrder) + 1) % orders.length;
    setSortOrder(orders[nextIndex]);
  };

  const { width } = useWindowDimensions();
  const numColumns = width > 1200 ? 5 : width > 800 ? 3 : 2;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.logo}>ShopX</Text>
      </View>

      <SearchBar
        value={search}
        onChangeText={setSearch}
        onFilterPress={toggleSort}
      />

      <View style={{ height: 60 }}>
        <CategoryTabs
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </View>

      {sortOrder !== "default" && (
        <View style={styles.sortIndicator}>
          <Text style={styles.sortText}>
            Sorted by: {sortOrder.replace("-", " ")}
          </Text>
        </View>
      )}

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={THEME.colors.primary} />
        </View>
      ) : (
        <FlatList
          key={numColumns} // Force re-render when column count changes
          data={products}
          keyExtractor={(item) => item.id.toString()}
          numColumns={numColumns}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : null}
          showsVerticalScrollIndicator={false}
          // Web scroll fix: ensures the FlatList takes available space and scrolls
          style={
            Platform.OS === "web" ? { flex: 1, height: "100vh" } : { flex: 1 }
          }
          ListHeaderComponent={
            !search && selectedCategory === "all" ? <FeatureBanner /> : null
          }
          renderItem={({ item }) => (
            <ProductCard
              item={item}
              onPress={() => router.push(`/product/${item.id}`)}
            />
          )}
          onEndReached={loadMoreProducts}
          onEndReachedThreshold={0.5}
          ListFooterComponent={() =>
            loadingMore ? (
              <ActivityIndicator
                style={{ margin: 20 }}
                color={THEME.colors.primary}
              />
            ) : null
          }
          ListEmptyComponent={() => (
            <View style={styles.center}>
              <Text style={styles.emptyText}>No products found</Text>
            </View>
          )}
        />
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
    paddingHorizontal: THEME.spacing.md,
    paddingVertical: THEME.spacing.sm,
    backgroundColor: THEME.colors.background,
  },
  logo: {
    fontSize: 24,
    fontWeight: "bold",
    color: THEME.colors.primary,
  },
  listContent: {
    paddingHorizontal: THEME.spacing.md,
    paddingTop: THEME.spacing.md,
    paddingBottom: THEME.spacing.xl,
  },
  columnWrapper: {
    justifyContent: "flex-start",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  emptyText: {
    color: THEME.colors.textSecondary,
    fontSize: 16,
  },
  sortIndicator: {
    paddingHorizontal: THEME.spacing.md,
    paddingBottom: 4,
  },
  sortText: {
    fontSize: 11,
    color: THEME.colors.primary,
    fontWeight: "600",
    textTransform: "uppercase",
  },
});
