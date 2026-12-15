import type { CSSProperties } from 'react';
import './PromoBanner.css';

interface PromoBannerProps {
  onClick: () => void;
}

// точки гирлянды
const lights = Array.from({ length: 20 });

// ❄️ снег генерируется ОДИН РАЗ на уровне модуля — позиции стабильны между ре-рендерами
const SNOW_COUNT = 55; // ← хочешь ещё больше снега — подними число
const snowflakes = Array.from({ length: SNOW_COUNT }, (_, i) => {
  const size = 2 + Math.random() * 4;       // 2..6px — разные снежинки
  return {
    id: i,
    left: Math.random() * 100,              // % по горизонтали
    size,
    duration: 2.5 + Math.random() * 3,      // 2.5..5.5s — разные скорости
    delay: -Math.random() * 6,              // отрицательная → поток уже «в разгаре»
    drift: (Math.random() - 0.5) * 60,      // -30..30px — снос ветром вбок
    opacity: 0.5 + Math.random() * 0.5,     // 0.5..1 — глубина
  };
});

export default function PromoBanner({ onClick }: PromoBannerProps) {
  return (
    <div className="promo" role="region" aria-label="Новогоднее предложение">
      {/* гирлянда сверху */}
      <div className="promo__garland" aria-hidden="true">
        {lights.map((_, i) => (
          <span key={i} className="promo__bulb" style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>

      <button className="promo__btn" onClick={onClick}>
        🎁 Новогоднее предложение
      </button>

      {/* ❄️ плотный снег */}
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