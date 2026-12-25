import { TESTIMONIALS } from '../data/siteData';
import './Testimonials.css';

export function Testimonials() {
  return (
    <section
      className="section section--surface"
      id="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="testimonials__header">
          <span className="eyebrow">Відгуки клієнтів</span>
          <h2 id="testimonials-heading" className="heading-h2">
            Що кажуть герої моїх зйомок
          </h2>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((item) => (
            <figure key={item.id} className="testimonial-card">
              <span className="testimonial-card__mark" aria-hidden="true">
                “
              </span>
              <blockquote className="testimonial-card__quote">{item.quote}</blockquote>
              <figcaption className="testimonial-card__author">
                <span className="testimonial-card__name">{item.author}</span>
                <span className="testimonial-card__shoot">{item.shootType}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
