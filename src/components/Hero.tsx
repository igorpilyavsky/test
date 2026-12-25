import { useCallback, useEffect, useState } from 'react';
import { PORTFOLIO_ITEMS } from '../data/siteData';
import './Hero.css';

const AUTO_SLIDE_MS = 4200;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = PORTFOLIO_ITEMS.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(goNext, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, goNext]);

  const currentSlide = PORTFOLIO_ITEMS[activeIndex];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="eyebrow">Фотограф · Умань та виїзні зйомки</span>
          <h1 id="hero-title" className="heading-display hero__title">
            Краса у кожній деталі
          </h1>
          <p className="body-large hero__subtitle">
            Фотографії, що закарбують особливу мить
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary hero__primary-cta">
              Записатись на зйомку
            </a>
            <a href="#portfolio" className="btn btn--ghost hero__secondary-cta">
              Дивитись портфоліо
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div
          className="hero__carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Карусель вибраних робіт портфоліо"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="hero__media">
            {PORTFOLIO_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <img
                  key={item.id}
                  src={item.image}
                  alt={item.alt}
                  className={`hero__image ${isActive ? 'hero__image--active' : ''}`}
                  width={900}
                  height={1125}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  aria-hidden={!isActive}
                />
              );
            })}

            <div className="hero__caption-bar">
              <span className="hero__caption-cat">{currentSlide.categoryLabel}</span>
              <span className="hero__caption-title">{currentSlide.title}</span>
            </div>

            <div className="hero__controls">
              <button
                type="button"
                className="hero__arrow"
                onClick={goPrev}
                aria-label="Попередній кадр"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M15 6L9 12L15 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="hero__arrow"
                onClick={goNext}
                aria-label="Наступний кадр"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 6L15 12L9 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="hero__dots" role="tablist" aria-label="Слайди портфоліо">
            {PORTFOLIO_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Кадр ${idx + 1}: ${item.title}`}
                  className={`hero__dot ${isActive ? 'hero__dot--active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
