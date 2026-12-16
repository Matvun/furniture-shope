import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Header from './components/header';
import Footer from './components/footer';
import Home from './pages/home';
import Catalog from './pages/catalog';
import ProductPage from './pages/productpage';
import Cart from './pages/cart';
import Contacts from './pages/contacts';
import { loadProducts } from './store/productsSlice';
import { selectSelectedProduct } from './store/selectors';
import { openProduct, goBack, setPage } from './store/uiSlice';

function App() {
  const dispatch = useDispatch();
  const page = useSelector((state) => state.ui.page);
  const selectedProduct = useSelector(selectSelectedProduct);

  useEffect(() => {
    dispatch(loadProducts());
  }, [dispatch]);

  const handleOpenProduct = (id) => {
    dispatch(openProduct(id));
  };

  const handleGoBack = () => {
    dispatch(goBack());
  };

  const renderPage = () => {
    if (page === 'home') {
      return <Home onOpenProduct={handleOpenProduct} />;
    } else if (page === 'catalog') {
      return <Catalog onOpenProduct={handleOpenProduct} />;
    } else if (page === 'product') {
      return <ProductPage product={selectedProduct} onBack={handleGoBack} />;
    } else if (page === 'cart') {
      return <Cart />;
    } else if (page === 'contacts') {
      return <Contacts />;
    }
    return null;
  };

  return (
    <div>
      <Header page={page} onNavigate={(p) => dispatch(setPage(p))} />
      <main style={{ minHeight: '70vh', padding: '20px' }}>{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;