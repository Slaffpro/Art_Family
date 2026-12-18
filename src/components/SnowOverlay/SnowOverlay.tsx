import type { CSSProperties } from 'react';
import './SnowOverlay.css';

// Адаптивное количество: меньше на мобильных
const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
const SNOW_COUNT = isMobile ? 40 : 90;

const flakes = Array.from({ length: SNOW_COUNT }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: 2 + Math.random() * 5,
  duration: 6 + Math.random() * 8,
  delay: -Math.random() * 14,
  opacity: 0.4 + Math.random() * 0.6,
}));

export default function SnowOverlay() {
  return (
    <div className="snow-overlay" aria-hidden="true">
      {flakes.map((s) => (
        <span
          key={s.id}
          className="snow-overlay__flake"
          style={
            {
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}