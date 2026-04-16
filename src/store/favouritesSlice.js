import { createSlice } from "@reduxjs/toolkit";
import { storage, STORAGE_KEYS } from "../utils/storage";

const favSlice = createSlice({
  name: "favourites",
  initialState: {
    items: [],
  },
  reducers: {
    setFavItems: (state, action) => {
      state.items = action.payload;
    },
    toggleFav: (state, action) => {
      const product = action.payload;
      const index = state.items.findIndex((i) => i.id === product.id);
      
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(product);
      }
      
      // Save to storage
      storage.save(STORAGE_KEYS.FAVOURITES, state.items);
    },
    removeFav: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
      storage.save(STORAGE_KEYS.FAVOURITES, state.items);
    },
  },
});

export const { setFavItems, toggleFav, removeFav } = favSlice.actions;

// Thunk to load favorites
export const loadFavourites = () => async (dispatch) => {
  const items = await storage.load(STORAGE_KEYS.FAVOURITES);
  if (items) {
    dispatch(setFavItems(items));
  }
};

export default favSlice.reducer;
