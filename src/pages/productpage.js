import React from 'react';
import { useDispatch } from 'react-redux';
import usePageTitle from '../hooks/usePageTitle';
import { addToCart } from '../store/cartSlice';
import styles from './productpage.module.css';

function ProductPage({ product, onBack }) {
  const dispatch = useDispatch();

  usePageTitle(product ? `${product.name} — Мебельный магазин` : 'Товар не найден');

  if (!product) {
    return <p>Товар не найден</p>;
  }

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={onBack}>
        ← Назад
      </button>
      <div className={styles.content}>
        <div className={styles.imageWrapper}>
          <img src={product.image} alt={product.name} className={styles.mainImage} />
        </div>
        <div className={styles.info}>
          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.category}>{product.category}</p>
          <p className={styles.price}>{product.price} BYN</p>
          <h3 className={styles.descTitle}>Описание</h3>
          <p className={styles.description}>{product.description}</p>
          <button
            className={styles.buyBtn}
            onClick={() => dispatch(addToCart(product))}
          >
            Добавить в корзину
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;