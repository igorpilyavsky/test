import { CONTACT_LINKS } from '../data/siteData';
import './Footer.css';

export function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand-block">
          <span className="site-footer__brand">Анастасія Пилявська</span>
          <span className="site-footer__copy">© 2026 · Фотограф в Умані</span>
        </div>

        <div className="site-footer__links">
          <a
            href={CONTACT_LINKS.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="site-footer__link"
          >
            Instagram
          </a>
          <a
            href={CONTACT_LINKS.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="site-footer__link"
          >
            Telegram
          </a>
          <button
            type="button"
            className="site-footer__link site-footer__top"
            onClick={handleScrollTop}
          >
            Догори ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
