import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import ProductCard from '../components/productcard';
import usePageTitle from '../hooks/usePageTitle';
import { selectFilteredProducts } from '../store/selectors';
import { setCategory, setSearchInput, applySearch } from '../store/uiSlice';
import styles from './catalog.module.css';

function Catalog({ onOpenProduct }) {
  usePageTitle('Каталог — Мебельный магазин');

  const dispatch = useDispatch();
  const products = useSelector(selectFilteredProducts);
  const category = useSelector((state) => state.ui.category);
  const searchInput = useSelector((state) => state.ui.searchInput);

  const categories = ['Все', 'Диваны', 'Кресла', 'Столы', 'Стулья', 'Шкафы', 'Кровати'];

  return (
    <div>
      <h1 className={styles.title}>Каталог мебели</h1>

      <div className={styles.topBar}>
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={category === cat ? styles.activeBtn : styles.filterBtn}
              onClick={() => dispatch(setCategory(cat))}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.searchRow}>
          <input
            type="text"
            className={styles.search}
            placeholder="Поиск по названию..."
            value={searchInput}
            onChange={(event) => dispatch(setSearchInput(event.target.value))}
          />
          <button className={styles.searchBtn} onClick={() => dispatch(applySearch())}>
            Найти
          </button>
        </div>
      </div>

      {products.length === 0 ? (
        <p className={styles.empty}>Ничего не найдено</p>
      ) : (
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpen={onOpenProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Catalog;