import { createSelector } from 'reselect';

const selectProducts = (state) => state.products.items;
const selectCategory = (state) => state.ui.category;
const selectSearch = (state) => state.ui.search;

export const selectFilteredProducts = createSelector(
  [selectProducts, selectCategory, selectSearch],
  (products, category, search) => {
    const term = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchCategory = category === 'Все' || p.category === category;
      const matchSearch = !term || p.name.toLowerCase().includes(term);
      return matchCategory && matchSearch;
    });
  }
);

export const selectSelectedProduct = createSelector(
  [selectProducts, (state) => state.ui.selectedProductId],
  (products, id) => products.find((p) => p.id === id)
);

export const selectCartItems = (state) => state.cart.get('items');

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.get('quantity'), 0)
);

export const selectCartTotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.get('price') * item.get('quantity'), 0)
);