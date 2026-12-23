import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const EMPTY = { name: '', email: '', message: '' };

export function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle');
  const field = name => ({ name, required: true, className: 'field', value: form[name], onChange: e => setForm(old => ({ ...old, [name]: e.target.value })) });

  async function submit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('https://formsubmit.co/ajax/chyboubwalid@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _subject: `Digital Library message from ${form.name}` }),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true') throw new Error('The contact service did not accept the message.');
      setForm(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }
  return (
    <div className="wrap page contact">
      <header className="page-head"><h1>{t('contact.title')}</h1><p className="lead">{t('contact.subtitle')}</p></header>
      <form className="stack sheet" onSubmit={submit}>
        <div className="pair">
          <label className="labelled">{t('contact.name')}<input type="text" autoComplete="name" {...field('name')} /></label>
          <label className="labelled">{t('contact.email')}<input type="email" autoComplete="email" dir="ltr" {...field('email')} /></label>
        </div>
        <label className="labelled">{t('contact.message')}<textarea rows="6" placeholder={t('contact.messagePlaceholder')} {...field('message')} /></label>
        <button className="button large" disabled={status === 'sending'}>{t(status === 'sending' ? 'contact.sending' : 'contact.send')}</button>
        <p role="status" className={'form-status ' + status}>
          {status === 'sent' && <><strong>{t('contact.sent')}</strong> {t('contact.sentText')}</>}
          {status === 'failed' && t('contact.failed')}
        </p>
      </form>
    </div>
  );
}
