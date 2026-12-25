import { SERVICE_PACKAGES } from '../data/siteData';
import './Services.css';

interface ServicesProps {
  onSelectPackage: (packageTitle: string) => void;
}

export function Services({ onSelectPackage }: ServicesProps) {
  return (
    <section className="section" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="services__header">
          <span className="eyebrow">Послуги та ціни</span>
          <h2 id="services-heading" className="heading-h2">
            Прозорі формати зйомок
          </h2>
          <p className="body-large services__intro">
            Оберіть зручний формат — або напишіть мені, якщо плануєте особливу зйомку, і ми
            складемо індивідуальний план.
          </p>
        </div>

        <div className="services__grid">
          {SERVICE_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`package-card ${pkg.featured ? 'package-card--featured' : ''}`}
            >
              <div className="package-card__top">
                <span className="eyebrow">{pkg.badge}</span>
                <h3 className="heading-h3">{pkg.title}</h3>
                <p className="package-card__price">{pkg.price}</p>
                <p className="package-card__duration">{pkg.duration}</p>
              </div>

              <hr className="package-card__divider" />

              <ul className="package-card__features">
                {pkg.features.map((feat) => (
                  <li key={feat} className="package-card__feature">
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`btn btn--full ${pkg.featured ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => onSelectPackage(pkg.title)}
              >
                Обрати пакет
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
