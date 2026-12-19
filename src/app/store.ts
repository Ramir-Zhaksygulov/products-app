import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/products/productsSlice";
import { saveProducts } from "../features/products/productsStorage";

export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});

store.subscribe(() => {
  const state = store.getState();

  if (state.products.hasLoaded) {
    saveProducts({
      products: state.products.products,
      hasLoaded: state.products.hasLoaded,
    });
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
