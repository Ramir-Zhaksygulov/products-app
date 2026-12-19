import type { Product } from "../../types/Product";

const STORAGE_KEY = "products";

interface SavedProducts {
  products: Product[];
  hasLoaded: boolean;
}

export const loadProducts = (): SavedProducts | null => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
      return null;
    }

    return JSON.parse(savedData) as SavedProducts;
  } catch {
    return null;
  }
};

export const saveProducts = (data: SavedProducts) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Не удалось сохранить товары:", error);
  }
};
