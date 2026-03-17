// src/features/Cart/CartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  buttonDiscount: 0,
  couponDiscount: 0
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) existingItem.quantity += 1;
      else state.items.push({ ...action.payload, quantity: 1 });
    },
    removeFromCart: (state, action) => {
      state.items.splice(action.payload, 1);
    },
    increaseQuantity: (state, action) => {
      state.items[action.payload].quantity += 1;
    },
    decreaseQuantity: (state, action) => {
      if (state.items[action.payload].quantity > 1)
        state.items[action.payload].quantity -= 1;
    },
    clearCart: (state) => {
      state.items = [];
      state.buttonDiscount = 0;
      state.couponDiscount = 0;
    },
    setButtonDiscount: (state, action) => {
      state.buttonDiscount = action.payload;
    },
    setCouponDiscount: (state, action) => {
      state.couponDiscount = action.payload;
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  setButtonDiscount,
  setCouponDiscount
} = cartSlice.actions;

export default cartSlice.reducer;