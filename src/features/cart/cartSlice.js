import { createSlice } from "@reduxjs/toolkit";

const initialState = { items: {} }; // items[id] = { id, name, price, img, qty, category }

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const p = action.payload;
      if (!state.items[p.id]) {
        state.items[p.id] = { ...p, qty: 1 };
      }
    },
    increase(state, action) {
      const id = action.payload;
      if (state.items[id]) state.items[id].qty += 1;
    },
    decrease(state, action) {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].qty -= 1;
        if (state.items[id].qty <= 0) delete state.items[id];
      }
    },
    remove(state, action) {
      delete state.items[action.payload];
    },
    clear(state) {
      state.items = {};
    },
  },
});

export const { addToCart, increase, decrease, remove, clear } = cartSlice.actions;
export default cartSlice.reducer;

export const selectItems = (s) => Object.values(s.cart.items);
export const selectTotalCount = (s) =>
  Object.values(s.cart.items).reduce((a, b) => a + b.qty, 0);
export const selectTotalCost = (s) =>
  Object.values(s.cart.items).reduce((a, b) => a + b.qty * b.price, 0);
export const inCart = (id) => (s) => Boolean(s.cart.items[id]);
