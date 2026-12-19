import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Product } from "../../types/Product";
import { getProducts } from "../../services/productsApi";
import { loadProducts } from "./productsStorage";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  getProducts,
);

interface ProductsState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  hasLoaded: boolean;
}

const savedProducts = loadProducts();

const initialState: ProductsState = {
  products: savedProducts?.products ?? [],
  isLoading: false,
  error: null,
  hasLoaded: savedProducts?.hasLoaded ?? false,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },

    toggleLike: (state, action: PayloadAction<number>) => {
      const product = state.products.find(
        (product) => product.id === action.payload,
      );

      if (product) {
        product.isLiked = !product.isLiked;
      }
    },

    deleteProduct: (state, action: PayloadAction<number>) => {
      state.products = state.products.filter(
        (product) => product.id !== action.payload,
      );
    },

    addProduct: (state, action: PayloadAction<Product>) => {
      state.products.push(action.payload);
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.hasLoaded = true;

        const newProducts = action.payload.filter(
          (apiProduct) =>
            !state.products.some(
              (existingProduct) => existingProduct.id === apiProduct.id,
            ),
        );

        state.products.push(...newProducts);
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.isLoading = false;
        state.error = "Не удалось загрузить товары";
      });
  },
});

export const { setProducts, toggleLike, deleteProduct, addProduct } =
  productsSlice.actions;

export default productsSlice.reducer;
