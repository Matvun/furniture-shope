import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    page: 'home',
    selectedProductId: null,
    category: 'Все',
    searchInput: '',
    search: '',
  },
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    openProduct: (state, action) => {
      state.selectedProductId = action.payload;
      state.page = 'product';
    },
    goBack: (state) => {
      state.selectedProductId = null;
      state.page = 'catalog';
    },
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setSearchInput: (state, action) => {
      state.searchInput = action.payload;
    },
    applySearch: (state) => {
      state.search = state.searchInput;
    },
  },
});

export const {
  setPage,
  openProduct,
  goBack,
  setCategory,
  setSearchInput,
  applySearch,
} = uiSlice.actions;

export default uiSlice.reducer;