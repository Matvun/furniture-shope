import React from 'react';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../store/selectors';
import styles from './header.module.css';

function Header({ page, onNavigate }) {
  const cartCount = useSelector(selectCartCount);

  return (
    <header className={styles.header}>
      <div className={styles.logoBlock}>
        <img src="/foto/logo.png" alt="CozyHome" className={styles.logoImg} />
        <div className={styles.logoText}>Мебельный Магазин</div>
      </div>
      <nav className={styles.nav}>
        <button onClick={() => onNavigate('home')}>Главная</button>
        <button onClick={() => onNavigate('catalog')}>Каталог</button>
        <button onClick={() => onNavigate('cart')}>
          Корзина{cartCount > 0 ? ` (${cartCount})` : ''}
        </button>
        <button onClick={() => onNavigate('contacts')}>Контакты</button>
      </nav>
    </header>
  );
}

export default Header;