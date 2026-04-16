import { Tabs } from "expo-router";
import { Provider } from "react-redux";
import { store } from "../src/store/store";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "../src/constants/theme";
import Toast from "../src/components/common/Toast";

export default function Layout() {
  return (
    <Provider store={store}>
      <Tabs screenOptions={{
        tabBarActiveTintColor: THEME.colors.primary,
        tabBarInactiveTintColor: THEME.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: THEME.colors.surface,
          borderTopColor: THEME.colors.border,
        },
        headerShown: false,
      }}>
        <Tabs.Screen 
          name="index" 
          options={{ 
            title: "Shop",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="storefront-outline" size={size} color={color} />
            )
          }} 
        />
        <Tabs.Screen 
          name="favourites" 
          options={{ 
            title: "Saved",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="heart-outline" size={size} color={color} />
            )
          }} 
        />
        <Tabs.Screen 
          name="cart" 
          options={{ 
            title: "Cart",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cart-outline" size={size} color={color} />
            )
          }} 
        />
        <Tabs.Screen 
          name="product/[id]" 
          options={{ 
            href: null, // Hide from tabs
          }} 
        />
      </Tabs>
      <Toast />
    </Provider>
  );
}
