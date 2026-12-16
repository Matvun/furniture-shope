import React, { useState, useRef, useEffect } from 'react';
import usePageTitle from '../hooks/usePageTitle';
import styles from './contacts.module.css';

const shops = [
  {
    id: 1,
    city: 'Минск — Тц "МОМО"',
    address: 'Партизанский проспект, 150А',
    hours: 'Пн–Вс: 10:00 – 21:00'
  },
  {
    id: 2,
    city: 'Минск — тц "Prizma"',
    address: 'пр-т Партизанский, 79',
    hours: 'Пн–Сб: 10:00 – 21:00'
  },
  {
    id: 3,
    city: 'Минск — тц "Galleria Minsk"',
    address: 'пр-т Победителей, 9',
    hours: 'Пн–Вс: 10:00 – 21:00'
  }
];

function Contacts() {
  usePageTitle('Контакты — Мебельный магазин');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const nameInputRef = useRef(null);

  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      return;
    }
    setSent(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Контакты и салоны</h1>
      <p className={styles.subtitle}>
        Приходите посмотреть мебель вживую или задайте вопрос нашим консультантам
      </p>

      <div className={styles.infoGrid}>
        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>Служба поддержки</h2>
          <p className={styles.row}><strong>Телефон:</strong> +375 (29) 123-45-67</p>
          <p className={styles.row}><strong>Email:</strong> mebel-shop@gmail.by</p>
          <p className={styles.row}><strong>Колл-центр:</strong> ежедневно с 09:00 до 21:00</p>
          <p className={styles.row}><strong>Доставка:</strong> по всей Беларуси</p>
        </div>

        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>Фирменные магазины</h2>
          {shops.map((shop) => (
            <div key={shop.id} className={styles.shopItem}>
              <div className={styles.shopCity}>{shop.city}</div>
              <div className={styles.shopDetail}>{shop.address}</div>
              <div className={styles.shopDetail}>{shop.hours}</div>
            </div>
          ))}
        </div>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <h2 className={styles.sectionTitle}>Написать нам</h2>
        <div className={styles.formRow}>
          <input
            ref={nameInputRef}
            type="text"
            className={styles.input}
            placeholder="Ваше имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            className={styles.input}
            placeholder="Телефон или email"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <textarea
          className={styles.textarea}
          placeholder="Ваш вопрос по товарам, доставке или наличию в салонах"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit" className={styles.submitBtn}>
          Отправить сообщение
        </button>
        {sent && (
          <div className={styles.success}>
            Спасибо! Ваше сообщение отправлено, консультант скоро свяжется с вами.
          </div>
        )}
      </form>
    </div>
  );
}

export default Contacts;