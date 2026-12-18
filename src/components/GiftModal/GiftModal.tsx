import { useEffect, useState, useRef } from 'react';
import type { Gift } from '../../data/newyear';
import './GiftModal.css';

interface GiftModalProps {
  gift: Gift;
  onClose: () => void;
}

const CONTACTS = {
  telegram: 'tg://resolve?domain=Slaffpro',
  Max: 'https://max.ru/u/f9LHodD0cOJMzG4lZTGulL01QJDhkqmUoRjx8t0sS_uYdAxrPmkmReIWJrI',
  email: 'mailto:w-graf@mail.ru',
  vk: 'https://vk.ru/slavagraf',
};

export default function GiftModal({ gift, onClose }: GiftModalProps) {
  // список фото: если есть gallery — используем её, иначе одно фото src
  const images =
    gift.gallery && gift.gallery.length > 0 ? gift.gallery : [gift.src];

  const [idx, setIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  // закрытие по Escape, листание стрелками
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, idx]);

  // при смене подарка — сбрасываем индекс на 0
  useEffect(() => {
    setIdx(0);
  }, [gift.id]);

  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  // свайп на мобильных
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx > 40) prev();
    else if (dx < -40) next();
    touchStartX.current = null;
  };

  const showArrows = images.length > 1;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Закрыть">
          ×
        </button>

        {/* фото + навигация */}
        <div
          className="modal__image"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <img
            src={images[idx]}
            alt={`${gift.title} — фото ${idx + 1}`}
            className="modal__img"
          />

          {showArrows && (
            <>
              <button
                className="modal__arrow modal__arrow--left"
                onClick={prev}
                aria-label="Предыдущее фото"
              >
                ‹
              </button>
              <button
                className="modal__arrow modal__arrow--right"
                onClick={next}
                aria-label="Следующее фото"
              >
                ›
              </button>

              {/* точки-индикаторы */}
              <div className="modal__dots" role="tablist">
                {images.map((_, i) => (
                  <button
                    key={i}
                    className={`modal__dot ${i === idx ? 'modal__dot--active' : ''}`}
                    onClick={() => setIdx(i)}
                    aria-label={`Фото ${i + 1} из ${images.length}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="modal__content">
          <h2 className="modal__title">{gift.title}</h2>
          <p className="modal__desc">{gift.desc}</p>

          <div className="modal__order">
            <h3 className="modal__order-title">Способы заказа</h3>
            <div className="modal__buttons">
              <a className="modal__btn" href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer">
                <TelegramIcon /> телеграмм
              </a>
              <a className="modal__btn" href={CONTACTS.Max} target="_blank" rel="noopener noreferrer">
                <MaxIcon /> Макс
              </a>
              <a className="modal__btn" href={CONTACTS.email}>
                <MailIcon /> почта
              </a>
              <a className="modal__btn" href={CONTACTS.vk} target="_blank" rel="noopener noreferrer">
                <VkIcon /> ВКонтакте
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- иконки ---------- */

function TelegramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
    </svg>
  );
}

function MaxIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="maxGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2f9bff" />
          <stop offset="55%" stopColor="#6a5cff" />
          <stop offset="100%" stopColor="#9b3bff" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="21" height="21" rx="6.5" fill="url(#maxGrad)" />
      <path
        fill="#fff"
        d="M12 6.2c-3.2 0-5.9 2.6-5.9 5.9 0 1.8.8 3.4 2.1 4.5l-1 2.4c-.2.5.3 1 .8.7l2.3-1.4c.5.1 1.1.2 1.7.2 3.2 0 5.9-2.6 5.9-5.9 0-3.4-2.7-6.4-5.9-6.4z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 7L2 7" />
    </svg>
  );
}

function VkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.785 16.241s.288-.032.436-.194c.136-.148.132-.427.132-.427s-.02-1.304.587-1.496c.598-.189 1.366 1.26 2.18 1.818.616.422 1.084.33 1.084.33l2.177-.03s1.14-.071.599-.97c-.044-.073-.314-.661-1.617-1.868-1.364-1.264-1.182-1.059.462-3.246.999-1.332 1.398-2.146 1.273-2.494-.12-.332-.856-.244-.856-.244l-2.45.015s-.182-.025-.317.056c-.132.079-.217.263-.217.263s-.39 1.037-.91 1.92c-1.096 1.86-1.534 1.96-1.713 1.842-.417-.272-.313-1.09-.313-1.672 0-1.82.276-2.578-.537-2.774-.27-.065-.468-.108-1.157-.115-.884-.009-1.633.003-2.057.21-.282.138-.5.444-.368.462.164.022.534.1.73.365.253.342.244 1.111.244 1.111s.145 2.13-.34 2.392c-.333.181-.79-.188-1.77-1.886-.501-.87-.879-1.83-.879-1.83s-.073-.178-.203-.274c-.158-.117-.378-.154-.378-.154l-2.327.015s-.35.01-.478.162c-.114.135-.009.413-.009.413s1.837 4.3 3.92 6.47c1.907 1.987 4.072 1.856 4.072 1.856h.982z" />
    </svg>
  );
}