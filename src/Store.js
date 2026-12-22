import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice";

// Create the Redux store and add the cart reducer to it.
const store = configureStore({
  reducer: {
    // Keep the cart state under the "cart" name in the store.
    cart: cartReducer,
  },
});

// Export the store so the app can provide it to React components.
export default store;