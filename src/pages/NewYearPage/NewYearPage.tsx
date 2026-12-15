import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import ChristmasGarland from '../../components/ChristmasGarland/ChristmasGarland';
import SnowOverlay from '../../components/SnowOverlay/SnowOverlay';
import { artists } from '../../data/artists';
import { gifts } from '../../data/newyear';
import './NewYearPage.css';

const showcase = [
  ...artists.jeweler.works.slice(0, 6).map((w) => ({ ...w, who: 'Вячеслав' })),
  ...artists.painter.works.slice(0, 6).map((w) => ({ ...w, who: 'Татьяна' })),
];

export default function NewYearPage() {
  const navigate = useNavigate();
  const goHome = () => navigate('/');

  return (
    <>
      <Header />

      <main className="ny">
        <ChristmasGarland />
        <header className="ny__top">
          <h1 className="ny__title">Новогоднее предложение</h1>
          <p className="ny__lead">
            Подарки, сделанные руками. 
          </p>
          <p className="ny__lead">
            Готовые наборы и работы на заказ.
          </p>
        </header>

        <section className="ny__section">
          <h2 className="ny__h2">Подарочные наборы</h2>
          <div className="ny__grid ny__grid--gifts">
            {gifts.map((g) => (
              <article className="ny__card ny__card--gift" key={g.id}>
                <img className="ny__img" src={g.src} alt={g.title} />
                <h3 className="ny__card-title">{g.title}</h3>
                <p className="ny__card-desc">{g.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ny__section">
          <h2 className="ny__h2">Работы к празднику</h2>
          <div className="ny__grid">
            {showcase.map((w) => (
              <figure className="ny__card" key={`${w.who}-${w.id}`}>
                <img className="ny__img" src={w.src} alt={w.title} />
                <figcaption className="ny__cap">
                  <span className="ny__cap-title">{w.title}</span>
                  <span className="ny__cap-who">{w.who}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <footer className="ny__foot">
          <button className="ny__back ny__back--big" onClick={goHome}>
            Вернуться к мастерам
          </button>
        </footer>
      </main>

      {/* ❄️ снег теперь ТОЛЬКО на новогодней */}
      <SnowOverlay />
    </>
  );
}