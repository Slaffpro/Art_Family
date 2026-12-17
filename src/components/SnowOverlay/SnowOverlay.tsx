import type { CSSProperties } from 'react';
import './SnowOverlay.css';

const flakes = Array.from({ length: 120 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: 2 + Math.random() * 5,
  duration: 6 + Math.random() * 8,
  delay: -Math.random() * 14,
  drift: (Math.random() - 0.5) * 120,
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
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
              '--drift': `${s.drift}px`,
              '--op': s.opacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}