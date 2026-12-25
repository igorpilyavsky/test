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
              Я фотографка з Умані, яка закохана у природне світло, тихі емоції та справжність
              моменту. Знімаю портрети, затишний lifestyle, Love Story в уманській «Софіївці» та
              камерні весілля по всій Україні.
            </p>
            <p className="about__paragraph">
              На моїх зйомках не потрібно знати, «куди подіти руки» чи ідеально позувати. Ми
              знайомимось заздалегідь, підбираємо легкі образи й локацію, а під час зустрічі просто
              гуляємо, спілкуємось і зберігаємо тепло, яке залишиться з вами на роки.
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
