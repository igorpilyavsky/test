import './Hero.css';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="eyebrow">Фотограф · Умань та виїзні зйомки</span>
          <h1 id="hero-title" className="heading-display hero__title">
            Щирі історії у мʼякому світлі
          </h1>
          <p className="body-large hero__subtitle">
            Портретна, lifestyle та весільна фотографія про живі емоції, легкість у кадрі та
            моменти, до яких хочеться повертатись.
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

        <figure className="hero__media">
          <img
            src="./images/hero.jpg"
            alt="Закохана пара на прогулянці у сонячному парку під час золотої години"
            className="hero__image"
            width={900}
            height={1125}
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  );
}
