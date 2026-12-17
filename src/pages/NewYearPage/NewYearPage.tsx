import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import ChristmasGarland from '../../components/ChristmasGarland/ChristmasGarland';
import SnowOverlay from '../../components/SnowOverlay/SnowOverlay';
import GiftModal from '../../components/GiftModal/GiftModal';
import CountdownTimer from '../../components/СountdownTimer/СountdownTimer';
import HeroBanner from '../../components/HeroBanner';
import { artists } from '../../data/artists';
import { gifts, type Gift } from '../../data/newyear';
import './NewYearPage.css';

const showcase = [
  ...artists.jeweler.works.slice(0, 6).map((w) => ({ ...w, who: 'Вячеслав' })),
  ...artists.painter.works.slice(0, 6).map((w) => ({ ...w, who: 'Татьяна' })),
];

export default function NewYearPage() {
  const navigate = useNavigate();
  const goHome = () => navigate('/');

  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);

  const openGift = (gift: Gift) => setSelectedGift(gift);

  return (
    <>
      <Header />

      <main className="ny">
        <ChristmasGarland />

        {/* ТАЙМЕР */}
        <CountdownTimer />

        {/* ГЛАВНЫЙ БАННЕР вместо старого заголовка */}
        <HeroBanner />

        {/* ПОДАРОЧНЫЕ НАБОРЫ */}
        <section className="ny__section">
          <h2 className="ny__h2">Подарочные наборы</h2>
          <div className="ny__grid ny__grid--gifts">
            {gifts.map((g) => (
              <article
                className="ny__card ny__card--gift ny__card--clickable"
                key={g.id}
                onClick={() => openGift(g)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openGift(g);
                  }
                }}
              >
                <img className="ny__img" src={g.src} alt={g.title} />
                <h3 className="ny__card-title">{g.title}</h3>
                <p className="ny__card-desc">{g.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* РАБОТЫ К ПРАЗДНИКУ */}
        <section className="ny__section">
          <h2 className="ny__h2">Работы к празднику</h2>
          <div className="ny__grid">
            {showcase.map((w) => (
              <figure
                className="ny__card ny__card--clickable"
                key={`${w.who}-${w.id}`}
                onClick={() =>
                  openGift({
                    id: w.id,
                    title: w.title,
                    desc: `Работа мастера: ${w.who}. Нажмите кнопку заказа, чтобы связаться.`,
                    src: w.src,
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openGift({
                      id: w.id,
                      title: w.title,
                      desc: `Работа мастера: ${w.who}. Нажмите кнопку заказа, чтобы связаться.`,
                      src: w.src,
                    });
                  }
                }}
              >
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

      <SnowOverlay />

      {selectedGift && (
        <GiftModal gift={selectedGift} onClose={() => setSelectedGift(null)} />
      )}
    </>
  );
}