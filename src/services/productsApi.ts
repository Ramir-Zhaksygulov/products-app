import axios from "axios";
import type { Product } from "../types/Product";

interface APIProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  images: string[];
  rating: number;
  brand?: string;
  stock: number;
}

interface ProductsResponse {
  products: APIProduct[];
  total: number;
  skip: number;
  limit: number;
}

const API_URL = "https://dummyjson.com/products";

export const getProducts = async (): Promise<Product[]> => {
  const response = await axios.get<ProductsResponse>(API_URL);

  return response.data.products.map((product) => ({
    ...product,
    brand: product.brand ?? "Без бренда",
    isLiked: false,
  }));
};
