import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/siteData';
import './Header.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header" id="top">
        <div className="container site-header__inner">
          <a href="#top" className="site-header__brand" onClick={handleLinkClick}>
            Анастасія Пилявська
          </a>

          <nav className="site-header__nav" aria-label="Основна навігація">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="site-header__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a href="#contact" className="btn btn--primary btn--sm site-header__cta">
              Записатись
            </a>

            <button
              type="button"
              className="site-header__burger"
              aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 8.5H20M4 15.5H20"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer — sibling of header to avoid backdrop-filter fixed containing-block */}
      <div
        id="mobile-drawer"
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="container mobile-drawer__nav" aria-label="Мобільна навігація">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-drawer__link"
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn--primary btn--full mobile-drawer__cta"
            tabIndex={menuOpen ? 0 : -1}
            onClick={handleLinkClick}
          >
            Записатись на зйомку
          </a>
        </nav>
      </div>
    </>
  );
}
