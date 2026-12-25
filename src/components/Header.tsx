import { useEffect, useState, type MouseEvent } from 'react';
import { NAV_LINKS } from '../data/siteData';
import './Header.css';

export type ThemeMode = 'light' | 'dark';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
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

  const handleBrandClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDark = theme === 'dark';

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#top" className="site-header__brand" onClick={handleBrandClick}>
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
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
              aria-pressed={isDark}
              title={isDark ? 'Світла тема' : 'Темна тема'}
            >
              {isDark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>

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
