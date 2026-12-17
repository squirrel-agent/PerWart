'use client'

import { useState } from 'react'
import { Heart, Search, ShoppingBag, UserRound, ArrowUpRight, Menu } from 'lucide-react'

const products = [
  {
    id: 1,
    image: '/PerWart/Gray T-shirt.png',
    alt: 'Модель в лаконичном городском образе',
    name: 'Серая футболка',
    description: 'Серая футболка с фирменным принтом',
    price: '69 000',
  },
  {
    id: 2,
    image: '/PerWart/Hoodie.png',
    alt: 'Модель в осенней коллекции одежды',
    name: 'Худи "Бутурлиновка"',
    description: 'Худи в пустынной айдентике',
    price: '45 000',
  },
  {
    id: 3,
    image: '/PerWart/Pants.png',
    alt: 'Портрет модели в новой коллекции',
    name: 'Штаны "Карго"',
    description: 'Функционалльность и стиль',
    price: '98 000',
  },
  {
    id: 4,
    image: '/PerWart/Pizd.png',
    alt: 'Модель в минималистичном образе',
    name: 'Манижа',
    description: 'Отказ от массмаркета',
    price: '190 000',
  },
]

export default function Page() {
  const [favorites, setFavorites] = useState<number[]>([])
  const [bagCount, setBagCount] = useState(0)

  function toggleFavorite(id: number) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  return (
    <main>
      <div className="notice-bar">+50 % к стоимости каждого товара автоматически будут перечислены на нужды СВО</div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="PerWart — на главную">PerWart</a>
        <nav className="header-nav" aria-label="Основная навигация">
          <a href="#catalog">Каталог</a>
          <a href="#catalog">Новинки</a>
          <a href="#svo">СВО</a>
          <a href="#footer">Контакты</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button language" aria-label="Выбрать язык">RU</button>
          <button className="icon-button search-action" aria-label="Поиск"><Search /></button>
          <button className="icon-button account-action" aria-label="Личный кабинет"><UserRound /></button>
          <button className="icon-button favorite-action" aria-label={`Избранное, ${favorites.length} товаров`}><Heart /></button>
          <button className="icon-button bag-action" aria-label={`Корзина, ${bagCount} товаров`}><ShoppingBag /><span className="bag-count">{bagCount}</span></button>
          <button className="icon-button mobile-menu" aria-label="Открыть меню"><Menu /></button>
        </div>
      </header>

      <section className="hero" id="top" aria-label="Новая коллекция PerWart">
        <img
          className="hero-image"
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-xL7bWNK3M32qUz7sc04HB1F6sZdYYP.webp"
          alt="Два редакционных образа новой коллекции в бутике"
        />
        <div className="hero-copy" id="editorial">
          <span className="eyebrow">Коллекция · 2026</span>
          <h1>Новая форма<br />привычного</h1>
          <a className="hero-link" href="#catalog">Смотреть коллекцию <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <span className="hero-index">01 — 04</span>
      </section>

      <section className="catalog-section" id="catalog">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PerWart / подборка</span>
            <h2>Новинки</h2>
          </div>
          <span className="product-total">04 изделия</span>
        </div>

        <div className="product-grid">
          {products.map((product, index) => {
            const isFavorite = favorites.includes(product.id)
            return (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img className="product-image" src={product.image} alt={product.alt} loading="lazy" />
                  <span className="product-tag">Новинка</span>
                  <button
                    className={`product-heart${isFavorite ? ' is-favorite' : ''}`}
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                    aria-pressed={isFavorite}
                  >
                    <Heart fill={isFavorite ? 'currentColor' : 'none'} />
                  </button>
                  <span className="product-number">0{index + 1}</span>
                  <button className="quick-add" onClick={() => setBagCount((count) => count + 1)} aria-label="Добавить товар в корзину">
                    <ShoppingBag />
                  </button>
                </div>
                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                     <p>{product.description}</p>
                  </div>
                  <span className="product-price">{product.price} ₽</span>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="donation-section" id="svo" aria-labelledby="svo-heading">
        <span className="eyebrow">PerWart / социальная инициатива</span>
        <h2 id="svo-heading">СВО</h2>
        <p>Мы верим, что даже самая маленькая покупка способна изменить чью-то судьбу. Именно поэтому часть средств от продажи нашей одежды мы с любовью направляем на поддержку СВО. Вместе с вами мы дарим надежду тем, кто особенно нуждается в нашей заботе. Каждая приобретённая футболка становится маленьким вкладом в большое доброе дело. Ведь делать мир лучше так просто — достаточно обновить гардероб..</p>
      </section>

      <footer className="site-footer" id="footer">
        <div className="footer-top">
          <a className="footer-wordmark" href="#top">PerWart</a>
          <p className="footer-note">Одежда для своего ритма.<br />Москва · Россия</p>
        </div>
        <div className="footer-bottom">
          <span>© PerWart 2026</span>
          <div className="footer-contacts">
            <a href="mailto:hello@perwart.ru">hello@perwart.ru</a>
            <a href="tel:+70000000000">+7 (000) 000-00-00</a>
            <span>Москва, метро Новохохловская</span>
          </div>
          <a className="back-to-top" href="#top">Наверх ↑</a>
        </div>
      </footer>
    </main>
  )
}
