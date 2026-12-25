import { useEffect, useState, type FormEvent } from 'react';
import { CONTACT_LINKS, SERVICE_PACKAGES } from '../data/siteData';
import './Contact.css';

interface ContactProps {
  selectedPackage: string;
}

export function Contact({ selectedPackage }: ContactProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [packageChoice, setPackageChoice] = useState(
    selectedPackage || SERVICE_PACKAGES[1].title,
  );
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPackage) {
      setPackageChoice(selectedPackage);
      setSubmitted(false);
    }
  }, [selectedPackage]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Будь ласка, вкажіть ваше імʼя та контакт для звʼязку.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="container contact__grid">
        <div className="contact__info">
          <span className="eyebrow">Контакти</span>
          <h2 id="contact-heading" className="heading-h2">
            Обговоримо вашу зйомку
          </h2>
          <p className="body-large contact__desc">
            {CONTACT_LINKS.city}. Напишіть мені у зручний месенджер або залиште коротку заявку —
            відповім протягом дня та підкажу вільні дати.
          </p>

          <div className="contact__messengers">
            <a
              href={CONTACT_LINKS.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--secondary contact__social-btn"
            >
              <svg
                className="contact__social-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M21 5L2.9 12.1c-.8.3-.8 1.4 0 1.7l4.5 1.5 1.8 5.2c.2.7 1.1.9 1.6.4l2.7-2.6 4.7 3.4c.6.4 1.4.1 1.6-.6L22.5 6.4C22.7 5.5 21.8 4.7 21 5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M7.4 15.3L17.5 8.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>Telegram · {CONTACT_LINKS.telegramHandle}</span>
            </a>
            <a
              href={CONTACT_LINKS.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--secondary contact__social-btn"
            >
              <svg
                className="contact__social-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span>Instagram · {CONTACT_LINKS.instagramHandle}</span>
            </a>
          </div>

          <p className="contact__email">
            Пошта для запитів:{' '}
            <a href={`mailto:${CONTACT_LINKS.email}`} className="contact__email-link">
              {CONTACT_LINKS.email}
            </a>
          </p>
        </div>

        <div className="contact__form-card">
          {submitted ? (
            <div className="contact__success" role="status" aria-live="polite">
              <span className="eyebrow contact__success-badge">Запит отримано</span>
              <h3 className="heading-h3">Дякую, {name}!</h3>
              <p className="contact__success-text">
                Я отримала ваш запит щодо формату «{packageChoice}» і напишу на{' '}
                <strong>{contact}</strong> найближчим часом, щоб узгодити деталі та дату зйомки.
              </p>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setContact('');
                  setMessage('');
                }}
              >
                Надіслати ще один запит
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="contact-name" className="field__label">
                  Ваше імʼя *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Наприклад, Марія"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="field__control"
                />
              </div>

              <div className="field">
                <label htmlFor="contact-handle" className="field__label">
                  Telegram, Instagram або телефон *
                </label>
                <input
                  id="contact-handle"
                  name="contact"
                  type="text"
                  required
                  placeholder="@username або +380..."
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="field__control"
                />
              </div>

              <div className="field">
                <label htmlFor="contact-package" className="field__label">
                  Формат зйомки
                </label>
                <select
                  id="contact-package"
                  name="package"
                  value={packageChoice}
                  onChange={(e) => setPackageChoice(e.target.value)}
                  className="field__control"
                >
                  {SERVICE_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.title}>
                      {pkg.title} ({pkg.price})
                    </option>
                  ))}
                  <option value="Індивідуальний запит">Індивідуальний запит</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="contact-message" className="field__label">
                  Бажана дата або ідея зйомки
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  placeholder="Наприклад: Love Story наприкінці травня в Софіївці"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="field__control field__textarea"
                />
              </div>

              {error && (
                <p className="contact-form__error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="btn btn--primary btn--full">
                Надіслати запит
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
