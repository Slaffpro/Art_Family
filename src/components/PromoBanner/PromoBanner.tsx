import { useNavigate } from 'react-router-dom';
import type { CSSProperties } from 'react';
import './PromoBanner.css';

// точки гирлянды
const lights = Array.from({ length: 14 });

// ❄️ снег генерируется ОДИН РАЗ на уровне модуля — позиции стабильны между ре-рендерами
const SNOW_COUNT = 55;
const snowflakes = Array.from({ length: SNOW_COUNT }, (_, i) => {
  const size = 2 + Math.random() * 4;       // 2..6px
  return {
    id: i,
    left: Math.random() * 100,
    size,
    duration: 2.5 + Math.random() * 3,      // 2.5..5.5s
    delay: -Math.random() * 6,              // отрицательная → поток уже «в разгаре»
    drift: (Math.random() - 0.5) * 60,      // -30..30px снос
    opacity: 0.5 + Math.random() * 0.5,
  };
});

export default function PromoBanner() {
  const navigate = useNavigate();

  return (
    <div className="promo" role="region" aria-label="Новогоднее предложение">
      {/* гирлянда сверху */}
      <div className="promo__garland" aria-hidden="true">
        {lights.map((_, i) => (
          <span key={i} className="promo__bulb" style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>

      <button className="promo__btn" onClick={() => navigate('/happy-christmas')}>
        🎁 Новогоднее предложение
      </button>

      {/* ❄️ снег в баннере */}
      <div className="promo__snow" aria-hidden="true">
        {snowflakes.map((s) => (
          <span
            key={s.id}
            className="promo__flake"
            style={
              {
                left: `${s.left}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDuration: `${s.duration}s`,
                animationDelay: `${s.delay}s`,
                '--drift': `${s.drift}px`,
                '--op': s.opacity,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}