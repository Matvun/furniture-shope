import React from 'react';
import styles from './productcard.module.css';

function ProductCard({ product, onOpen }) {
  return (
    <div className={styles.card} onClick={() => onOpen(product.id)}>
      <img src={product.image} alt={product.name} className={styles.image} />
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.category}>{product.category}</p>
      <p className={styles.price}>{product.price} BYN</p>
      <button className={styles.button}>Подробнее</button>
    </div>
  );
}

export default ProductCard;