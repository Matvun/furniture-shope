import React from 'react';
import { useSelector } from 'react-redux';
import ProductCard from '../components/productcard';
import usePageTitle from '../hooks/usePageTitle';
import styles from './home.module.css';

function Home({ onOpenProduct }) {
  usePageTitle('Главная — Мебельный магазин');

  const products = useSelector((state) => state.products.items);

  return (
    <div>
      <h1 className={styles.title}>Наша мебель</h1>
      <p className={styles.subtitle}>Лучшие решения для вашего дома</p>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onOpen={onOpenProduct}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;