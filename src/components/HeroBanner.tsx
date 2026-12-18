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
            Авторсике игрушки расписанные в ручную. Сначала — 3D-моделирование и печать на принтере,
            затем — ручная роспись акрилом и лаком: каждая деталь проходит через наши руки. 
            Авторское виденье и художественная роспись.
            В коллекции — русские символы: Дед Мороз, Снегурочка, коза 2027 года, барашки, теремки.
            Как в старые добрые времена, когда новогодняя игрушка была не товаром, а волшебством из мастерской Деда Мороза.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;