import { createSlice } from '@reduxjs/toolkit';
import { fromJS } from 'immutable';

const initialState = fromJS({ items: [] });

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const index = state.get('items').findIndex((item) => item.get('id') === product.id);
      if (index >= 0) {
        return state.updateIn(['items', index, 'quantity'], (q) => q + 1);
      }
      return state.update('items', (items) =>
        items.push(fromJS({ ...product, quantity: 1 }))
      );
    },
    removeFromCart: (state, action) => {
      return state.update('items', (items) =>
        items.filter((item) => item.get('id') !== action.payload)
      );
    },
    clearCart: () => initialState,
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;