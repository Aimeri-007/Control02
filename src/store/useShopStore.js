import { create } from "zustand";
import { persist } from "zustand/middleware";

function toSnapshot(product) {
  return {
    id: product.id,
    title: product.title,
    price: Number(product.price) || 0,
    category: product.category || null,
    images: product.images || [],
  };
}

export const useShopStore = create(
  persist(
    (set) => ({
      favorites: [],
      cart: [],

      toggleFavorite: (product) =>
        set((state) => {
          const exists = state.favorites.some((item) => item.id === product.id);
          return {
            favorites: exists
              ? state.favorites.filter((item) => item.id !== product.id)
              : [toSnapshot(product), ...state.favorites],
          };
        }),

      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((item) => item.id !== Number(id)),
        })),

      addToCart: (product) =>
        set((state) => {
          const existing = state.cart.find(
            (item) => item.product.id === product.id
          );
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          return {
            cart: [...state.cart, { product: toSnapshot(product), quantity: 1 }],
          };
        }),

      updateCartQty: (id, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              cart: state.cart.filter((item) => item.product.id !== Number(id)),
            };
          }
          return {
            cart: state.cart.map((item) =>
              item.product.id === Number(id) ? { ...item, quantity } : item
            ),
          };
        }),

      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== Number(id)),
        })),

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "mini-marketplace-store",
    }
  )
);