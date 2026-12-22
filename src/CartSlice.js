import { createSlice } from "@reduxjs/toolkit";

// Create the cart's Redux state and the actions that update it.
const cartSlice = createSlice({
  name: "cart",

  // The cart starts with no items.
  initialState: [],

  reducers: {
    // Add a dish to the cart, or increase its quantity if it's already there.
    addToCart: (state, action) => {
      const existingItem = state.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    // Remove the dish whose ID is in the action payload.
    removeFromCart: (state, action) => {
      return state.filter(
        (item) => item.id !== action.payload
      );
    },

    // Find the dish by ID and increase its quantity by one.
    increaseQuantity: (state, action) => {
      const item = state.find(
        (item) => item.id === action.payload
      );

      if (item) item.quantity += 1;
    },

    // Find the dish by ID and decrease its quantity if it is above one.
    decreaseQuantity: (state, action) => {
      const item = state.find(
        (item) => item.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    // Replace the cart with an empty list.
    clearCart: () => [],
  },
});

// Export the action functions so other files can update the cart.
export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

// Export the reducer so the store can use the cart state.
export default cartSlice.reducer;