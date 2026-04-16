import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  SafeAreaView,
  useWindowDimensions 
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../src/store/cartSlice";
import { toggleFav } from "../src/store/favouritesSlice";
import { THEME } from "../src/constants/theme";
import ProductCard from "../src/components/ProductCard";
import SearchBar from "../src/components/SearchBar";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Favourites() {
  const allFavs = useSelector((state) => state.favourites.items);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [filteredFavs, setFilteredFavs] = useState([]);
  
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    let result = [...allFavs];
    
    // Search
    if (search) {
      result = result.filter(item => 
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Sort
    if (sortOrder === "low-high") result.sort((a, b) => a.price - b.price);
    else if (sortOrder === "high-low") result.sort((a, b) => b.price - a.price);
    else if (sortOrder === "rating") result.sort((a, b) => b.rating - a.rating);
    
    setFilteredFavs(result);
  }, [allFavs, search, sortOrder]);

  const toggleSort = () => {
    const orders = ["default", "low-high", "high-low", "rating"];
    const nextIndex = (orders.indexOf(sortOrder) + 1) % orders.length;
    setSortOrder(orders[nextIndex]);
  };

  const { width } = useWindowDimensions();
  const numColumns = width > 1200 ? 5 : width > 800 ? 3 : 2;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Favourites</Text>
        <Text style={styles.subtitle}>{allFavs.length} items saved</Text>
      </View>

      <SearchBar 
        value={search} 
        onChangeText={setSearch} 
        onFilterPress={toggleSort}
        placeholder="Search favourites..."
      />

      {sortOrder !== "default" && (
        <View style={styles.sortIndicator}>
          <Text style={styles.sortText}>Sorted by: {sortOrder.replace("-", " ")}</Text>
        </View>
      )}

      {allFavs.length > 0 ? (
        <FlatList
          key={numColumns} // Force re-render when column count changes
          data={filteredFavs}
          keyExtractor={(item) => item.id.toString()}
          numColumns={numColumns}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : null}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ProductCard 
              item={item} 
              onPress={() => router.push(`/product/${item.id}`)} 
            />
          )}
          ListEmptyComponent={() => (
            <View style={styles.center}>
              <Text style={styles.emptyText}>No matches for "{search}"</Text>
            </View>
          )}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-outline" size={80} color={THEME.colors.border} />
          <Text style={styles.emptyText}>Nothing saved yet</Text>
          <Text style={styles.emptySubtext}>Tap the heart on any product to save it here.</Text>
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
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: THEME.colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: THEME.colors.textSecondary,
    marginTop: 2,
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
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: THEME.spacing.xl,
    marginTop: -100,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    color: THEME.colors.textSecondary,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: THEME.colors.textMuted,
    textAlign: "center",
    marginTop: 8,
    maxWidth: 240,
  },
  sortIndicator: {
    paddingHorizontal: THEME.spacing.md,
    paddingTop: 4,
  },
  sortText: {
    fontSize: 11,
    color: THEME.colors.primary,
    fontWeight: "600",
    textTransform: "uppercase",
  }
});
