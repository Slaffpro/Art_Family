import styles from './HeroBanner.module.css';
import nyHero from '../assets/ny-hero.png'; // ← один уровень вверх

const HeroBanner = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        {/* ЛЕВАЯ ЧАСТЬ — картинка в рамке */}
        <div className={styles.imageWrap}>
          <img
            src={nyHero}
            alt="Новогодние игрушки ручной работы"
            className={styles.image}
          />
        </div>

        {/* ПРАВАЯ ЧАСТЬ — текст */}
        <div className={styles.content}>
          <h1 className={styles.title}>Новогодние игрушки — ручной работы!</h1>
          <p className={styles.text}>
            Предлагаем Вам наших, родных — Деда Мороза и Снегурочку. Дед Мороз
            как и положено в длинной шубе, шапке, с ледяным посохом. Длинная
            борода, чувствуется мощь и харизма русской души! Это Вам не заморский
            одинокий Santa в коротком полушубке, колпаком в ботиночках с
            идиотским видом. У нас и Снегурочка подобающе одета! Длинная, в пол,
            шуба, для тепла рук меховая муфта. Наша родная атрибутика —
            девица-краса, длинная коса, кокошник.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;