import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartItem } from "../types"

interface CartStore {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (productId: string, variantId?: string) => void
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (newItem) =>
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.productId === newItem.productId && item.variantId === newItem.variantId,
          )

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.productId === newItem.productId && item.variantId === newItem.variantId
                  ? { ...item, quantity: item.quantity + newItem.quantity }
                  : item,
              ),
            }
          }

          return { items: [...state.items, newItem] }
        }),

      removeItem: (productId, variantId) =>
        set((state) => ({
          items: state.items.filter((item) => !(item.productId === productId && item.variantId === variantId)),
        })),

      updateQuantity: (productId, quantity, variantId) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => !(item.productId === productId && item.variantId === variantId))
              : state.items.map((item) =>
                  item.productId === productId && item.variantId === variantId ? { ...item, quantity } : item,
                ),
        })),

      clearCart: () => set({ items: [] }),

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
      },
    }),
    {
      name: "helmet-cart-storage",
    },
  ),
)
