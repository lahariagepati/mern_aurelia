
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "CartSlice",

  initialState: [],

  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.find(
        (item) => item.name === action.payload.name
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        const finalObject = {
          ...action.payload,
          quantity: 1
        };

        state.push(finalObject);
      }
    }
  }
});

export const { addToCart } = cartSlice.actions;

export default cartSlice.reducer;
