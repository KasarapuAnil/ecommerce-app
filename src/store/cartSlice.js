import { createSlice } from "@reduxjs/toolkit";
import { storage, STORAGE_KEYS } from "../utils/storage";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    loading: false,
  },
  reducers: {
    setCartItems: (state, action) => {
      state.items = action.payload;
    },
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((i) => i.id === product.id);
      
      const currentQty = existingItem ? existingItem.quantity : 0;
      const moq = product.minimumOrderQuantity || 1;
      const stock = product.stock || 0;

      // Check stock
      if (currentQty + 1 > stock) {
        // We could handle this with an error state, but for now we just don't add
        return;
      }

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        // If not in cart, add with MOQ or 1
        state.items.push({ ...product, quantity: Math.max(1, moq) });
      }
      
      // Save to storage
      storage.save(STORAGE_KEYS.CART, state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
      storage.save(STORAGE_KEYS.CART, state.items);
    },
    increaseQty: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity < item.stock) {
        item.quantity += 1;
        storage.save(STORAGE_KEYS.CART, state.items);
      }
    },
    decreaseQty: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      const moq = item?.minimumOrderQuantity || 1;
      if (item && item.quantity > moq) {
        item.quantity -= 1;
        storage.save(STORAGE_KEYS.CART, state.items);
      }
    },
    clearCart: (state) => {
      state.items = [];
      storage.remove(STORAGE_KEYS.CART);
    },
  },
});

export const { 
  setCartItems, 
  addToCart, 
  removeFromCart, 
  increaseQty, 
  decreaseQty,
  clearCart 
} = cartSlice.actions;

// Thunk to load cart
export const loadCart = () => async (dispatch) => {
  const items = await storage.load(STORAGE_KEYS.CART);
  if (items) {
    dispatch(setCartItems(items));
  }
};

export default cartSlice.reducer;
