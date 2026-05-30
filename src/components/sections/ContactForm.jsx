import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { WHATSAPP_LINK } from '../../config/site';
import './ContactForm.css';

export default function ContactForm() {
  const { t, i18n } = useTranslation('common');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'quote',
    message: '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = form.subject === 'quote' ? t('form.quote') : t('form.general');
    const text = encodeURIComponent(
      `${subject}\n\n${form.name}\n${form.email}\n${form.phone}\n\n${form.message}`,
    );
    window.open(`${WHATSAPP_LINK}?text=${text}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="contact-form contact-form--success" role="status">
        <p>{t('form.success')}</p>
        <button type="button" className="btn btn--primary" onClick={() => setSubmitted(false)}>
          OK
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} lang={i18n.language}>
      <div className="contact-form__row">
        <label className="contact-form__field">
          <span>{t('form.name')}</span>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
          />
        </label>
        <label className="contact-form__field">
          <span>{t('form.email')}</span>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
          />
        </label>
      </div>
      <div className="contact-form__row">
        <label className="contact-form__field">
          <span>{t('form.phone')}</span>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            autoComplete="tel"
          />
        </label>
        <label className="contact-form__field">
          <span>{t('form.subject')}</span>
          <select name="subject" value={form.subject} onChange={handleChange}>
            <option value="quote">{t('form.quote')}</option>
            <option value="general">{t('form.general')}</option>
          </select>
        </label>
      </div>
      <label className="contact-form__field">
        <span>{t('form.message')}</span>
        <textarea
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={handleChange}
        />
      </label>
      <button type="submit" className="btn btn--primary contact-form__submit">
        {t('cta.send')}
      </button>
    </form>
  );
}
