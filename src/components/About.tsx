import { ABOUT_FACTS } from '../data/siteData';
import './About.css';

export function About() {
  return (
    <section className="section section--surface" id="about" aria-labelledby="about-heading">
      <div className="container about__grid">
        <figure className="about__media">
          <img
            src="./images/about-photographer.jpg"
            alt="Фотограф Анастасія Пилявська з камерою біля світлого вікна"
            className="about__image"
            loading="lazy"
            width={720}
            height={900}
          />
        </figure>

        <div className="about__content">
          <span className="eyebrow">Про фотографа</span>
          <h2 id="about-heading" className="heading-h2">
            Привіт, я Анастасія Пилявська
          </h2>
          <div className="about__story">
            <p className="body-large">
              Я фотограф з Умані, яка закохана у щирі емоції. Готова разом з вами передати цінність
              моменту. Знімаю портрети, сімейні зйомки, лайф-стайл, творчі зйомки.
            </p>
          </div>

          <dl className="about__facts">
            {ABOUT_FACTS.map((fact) => (
              <div key={fact.value} className="about__fact">
                <dt className="heading-h3 about__fact-value">{fact.value}</dt>
                <dd className="about__fact-label">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
