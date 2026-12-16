import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import usePageTitle from '../hooks/usePageTitle';
import { removeFromCart, clearCart } from '../store/cartSlice';
import { selectCartItems, selectCartTotal } from '../store/selectors';
import styles from './cart.module.css';

function Cart() {
  usePageTitle('Корзина — Мебельный магазин');

  const dispatch = useDispatch();
  const cart = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  const [form, setForm] = useState({ name: '', phone: '', address: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const isEmpty = !form.name.trim() || !form.phone.trim() || !form.address.trim();
    if (isEmpty) {
      alert('Поля не заполнены');
      return;
    }

    alert('Заказ оформлен!');
    dispatch(clearCart());
    setForm({ name: '', phone: '', address: '' });
  };

  if (cart.isEmpty()) {
    return <p className={styles.empty}>Корзина пуста</p>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Корзина</h1>

      <ul className={styles.list}>
        {cart.map((item) => (
          <li key={item.get('id')} className={styles.item}>
            <img src={item.get('image')} alt={item.get('name')} className={styles.image} />
            <div className={styles.info}>
              <p className={styles.name}>{item.get('name')}</p>
              <p className={styles.price}>
                {item.get('price')} BYN × {item.get('quantity')}
              </p>
            </div>
            <p className={styles.sum}>{item.get('price') * item.get('quantity')} BYN</p>
            <button
              className={styles.removeBtn}
              onClick={() => dispatch(removeFromCart(item.get('id')))}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.footer}>
        <p className={styles.total}>Итого: {total} BYN</p>
        <button className={styles.clearBtn} onClick={() => dispatch(clearCart())}>
          Очистить корзину
        </button>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <h2 className={styles.formTitle}>Оформление заказа</h2>
        <input
          type="text"
          name="name"
          placeholder="Ваше имя"
          value={form.name}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Телефон"
          value={form.phone}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="text"
          name="address"
          placeholder="Адрес доставки"
          value={form.address}
          onChange={handleChange}
          className={styles.input}
        />
        <button type="submit" className={styles.submitBtn}>
          Оформить заказ
        </button>
      </form>
    </div>
  );
}

export default Cart;