import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import cartReducer from './cartSlice';
import uiReducer from './uiSlice';

const logger = (store) => (next) => (action) => {
  console.log('prev state:', store.getState());
  console.log('action:', action);
  const result = next(action);
  console.log('next state:', store.getState());
  return result;
};

const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
  devTools: true,
});

export default store;