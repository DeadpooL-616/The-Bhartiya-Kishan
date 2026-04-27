import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const saved = window.localStorage.getItem("tbk-cart");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveCart = (items) => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem("tbk-cart", JSON.stringify(items));
};

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: loadCart(),
    isOpen: false,
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }

      saveCart(state.items);
      state.isOpen = true;
    },
    incrementQuantity: (state, action) => {
      const item = state.items.find((entry) => entry.id === action.payload);
      if (!item) {
        return;
      }

      item.quantity += 1;
      saveCart(state.items);
    },
    decrementQuantity: (state, action) => {
      const item = state.items.find((entry) => entry.id === action.payload);
      if (!item) {
        return;
      }

      item.quantity -= 1;
      state.items = state.items.filter((entry) => entry.quantity > 0);
      saveCart(state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((entry) => entry.id !== action.payload);
      saveCart(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      saveCart(state.items);
    },
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
  openCart,
  closeCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
export const selectCartOpen = (state) => state.cart.isOpen;

export default cartSlice.reducer;
