import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
} from '../data/siteData';
import './Portfolio.css';

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((curr) => {
      if (curr === null) return null;
      return (curr - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((curr) => {
      if (curr === null) return null;
      return (curr + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section className="section" id="portfolio" aria-labelledby="portfolio-heading">
      <div className="container">
        <div className="portfolio__header">
          <div className="portfolio__title-group">
            <span className="eyebrow">Портфоліо</span>
            <h2 id="portfolio-heading" className="heading-h2">
              Вибрані історії
            </h2>
          </div>

          <div
            className="portfolio__filters"
            role="tablist"
            aria-label="Фільтр робіт за категоріями"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const isSelected = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`filter-chip ${isSelected ? 'filter-chip--active' : ''}`}
                  onClick={() => {
                    setActiveCategory(filter.id);
                    setLightboxIndex(null);
                  }}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="portfolio__grid">
          {filteredItems.map((item, idx) => (
            <article key={item.id} className="portfolio-card">
              <button
                type="button"
                className="portfolio-card__trigger"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Відкрити фото «${item.title}» у повноекранному режимі`}
              >
                <div className="portfolio-card__image-wrap">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="portfolio-card__image"
                    loading="lazy"
                    width={600}
                    height={750}
                  />
                </div>
                <div className="portfolio-card__meta">
                  <span className="eyebrow">{item.categoryLabel}</span>
                  <h3 className="heading-h3 portfolio-card__title">{item.title}</h3>
                  <span className="portfolio-card__location">{item.location}</span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {currentItem && lightboxIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Перегляд фото: ${currentItem.title}`}
          onClick={closeLightbox}
        >
          <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__topbar">
              <span className="lightbox__counter">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <button
                type="button"
                className="lightbox__close"
                onClick={closeLightbox}
                aria-label="Закрити перегляд"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="lightbox__stage">
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={showPrev}
                aria-label="Попереднє фото"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M15 6L9 12L15 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <figure className="lightbox__figure">
                <img
                  src={currentItem.image}
                  alt={currentItem.alt}
                  className="lightbox__image"
                />
                <figcaption className="lightbox__caption">
                  <span className="lightbox__cat">{currentItem.categoryLabel}</span>
                  <strong className="lightbox__title">{currentItem.title}</strong>
                  <span className="lightbox__loc">{currentItem.location}</span>
                </figcaption>
              </figure>

              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={showNext}
                aria-label="Наступне фото"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
        </div>
      )}
    </section>
  );
}
