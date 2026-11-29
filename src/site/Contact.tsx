import React, { useState } from 'react';
import { PHONE, PHONE_HREF, EMAIL, WHATSAPP_HREF, btn } from './lib';
import { ArrowRight, Mail, Phone, Check, AlertCircle } from 'lucide-react';
import { Container, Reveal } from './ui';
import { useT } from './i18n';

type Status = 'idle' | 'sending' | 'sent' | 'error';
const inputCls =
  'w-full rounded-[4px] border border-t3-line bg-white px-4 py-3 text-[1rem] text-t3-ink placeholder:text-[#7A818A] transition-colors hover:border-[#B9BFC6] focus:border-t3-accent focus:outline-none focus:ring-2 focus:ring-t3-accent/25 disabled:bg-t3-bg';

export const Contact: React.FC = () => {
  const c = useT().contact;
  const [topic, setTopic] = useState<string>('');
  const [form, setForm] = useState({ email: '', phone: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const busy = status === 'sending';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: form.email,
          telefon: form.phone || c.notGiven,
          tema: topic || c.notGiven,
          message: form.message,
          _subject: c.subject,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      setStatus(res.ok ? 'sent' : 'error');
      if (res.ok) {
        setForm({ email: '', phone: '', message: '' });
        setTopic('');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="kontakt" aria-labelledby="kontakt-title" className="v3-dark bg-t3-night py-20 text-white lg:py-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <Reveal>
              <h2 id="kontakt-title" className="v3-display text-[2.4rem] sm:text-[3.2rem] lg:text-[3.8rem]">
                {c.title}
              </h2>
            </Reveal>
            <p className="mt-6 max-w-[30rem] text-[1.1rem] leading-relaxed text-t3-night-muted">
              {c.intro}
            </p>

            <div className="mt-10 grid gap-px overflow-hidden rounded-[6px] bg-t3-night-line md:grid-cols-3 lg:grid-cols-1">
              <a href={PHONE_HREF} className="group flex items-center justify-between gap-4 bg-t3-night-2 px-5 py-5 hover:bg-t3-night-3">
                <span>
                  <span className="block text-[0.85rem] text-t3-night-muted">{c.phone}</span>
                  <span className="v3-num v3-title mt-1 block whitespace-nowrap [text-wrap:nowrap] text-[1.5rem] md:text-[1.15rem] lg:text-[1.5rem]">{PHONE}</span>
                </span>
                <Phone size={22} aria-hidden="true" className="text-white/70 group-hover:text-white" />
              </a>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 bg-t3-night-2 px-5 py-5 hover:bg-t3-night-3">
                <span>
                  <span className="block text-[0.85rem] text-t3-night-muted">{c.whatsapp}</span>
                  <span className="mt-1 block text-[1.15rem] font-semibold">{c.writeMsg}</span>
                </span>
                <svg viewBox="0 0 16 16" fill="currentColor" className="h-[22px] w-[22px] text-white/70 group-hover:text-[#25D366]" aria-hidden="true">
                  <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
                </svg>
              </a>
              <a href={`mailto:${EMAIL}`} className="group flex items-center justify-between gap-4 bg-t3-night-2 px-5 py-5 hover:bg-t3-night-3">
                <span>
                  <span className="block text-[0.85rem] text-t3-night-muted">{c.email}</span>
                  <span className="mt-1 block text-[1.15rem] font-semibold">{EMAIL}</span>
                </span>
                <Mail size={22} aria-hidden="true" className="text-white/70 group-hover:text-white" />
              </a>
            </div>
          </div>

          <Reveal delay={120}>
          <form onSubmit={submit} className="rounded-[6px] bg-t3-bg p-6 text-t3-ink sm:p-10" aria-label={c.formLabel}>
            <fieldset disabled={busy} className="grid gap-6">
              <div>
                <span id="v3-topic" className="text-[0.95rem] font-semibold">
                  {c.need}
                </span>
                <div role="radiogroup" aria-labelledby="v3-topic" className="mt-3 flex flex-wrap gap-2">
                  {c.topics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={topic === t}
                      onClick={() => setTopic(topic === t ? '' : t)}
                      className="rounded-[4px] border border-t3-line bg-white px-4 py-2.5 text-[0.95rem] font-medium transition-colors hover:border-t3-ink/40 aria-checked:border-t3-ink aria-checked:bg-t3-ink aria-checked:text-white"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-[0.95rem] font-semibold">{c.email}</span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={c.emailPh}
                    className={inputCls}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-[0.95rem] font-semibold">
                    {c.phoneLabel} <span className="font-normal text-t3-muted">{c.optional}</span>
                  </span>
                  <input
                    type="tel"
                    autoComplete="tel"
                    placeholder={c.phonePh}
                    className={inputCls}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-[0.95rem] font-semibold">{c.message}</span>
                <textarea
                  required
                  rows={5}
                  placeholder={c.placeholder}
                  className={`${inputCls} resize-y`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </label>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" className={btn('primary', 'w-full sm:w-auto')}>
                  {busy ? c.sending : c.send}
                  {!busy && <ArrowRight size={18} aria-hidden="true" />}
                </button>
                <p role="status" aria-live="polite" className="text-[0.95rem]">
                  {status === 'sent' && (
                    <span className="inline-flex items-center gap-2 font-semibold text-[#137A3E]">
                      <Check size={18} aria-hidden="true" /> {c.sent}
                    </span>
                  )}
                  {status === 'error' && (
                    <span className="inline-flex items-center gap-2 font-semibold text-[#B42318]">
                      <AlertCircle size={18} aria-hidden="true" /> {c.error}
                    </span>
                  )}
                </p>
              </div>
            </fieldset>
          </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
