// src/stores/useProductStore.ts
import { create } from "zustand";

interface Product {
  id: number;
  name: string;
  price: number;
}

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: (apiCall: () => Promise<Product[]>) => Promise<void>;
  addProduct: (product: Product) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  loading: false,
  error: null,

  fetchProducts: async (apiCall) => {
    set({ loading: true, error: null });
    try {
      const products = await apiCall();
      set({ products, loading: false });
    } catch (err) {
      set({
        loading: false,
        error: err instanceof Error ? err.message : "未知错误",
      });
    }
  },

  addProduct: (product) =>
    set((state) => ({
      products: [...state.products, product],
    })),
}));