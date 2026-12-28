import React, { useState } from 'react';
import { Check, Copy, Loader2, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { PERSONAL_INFO } from '../constants/data';
import EditorialHeader from './EditorialHeader';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Existing EmailJS credentials preserved
    const SERVICE_ID = 'service_dkhsbjc';
    const TEMPLATE_ID = 'template_diaew2m';
    const PUBLIC_KEY = '8MK20F4scz3zTMh7-';

    const templateParams = {
      from_name: formState.name,
      from_email: formState.email,
      to_name: PERSONAL_INFO.name,
      message: formState.message,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      setStatus('sent');
      setFormState({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const copyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      window.setTimeout(() => setCopiedEmail(null), 2200);
    } catch {
      // Ignore if clipboard API is unavailable
    }
  };

  return (
    <section id="contact" className="dark-band border-t-4 border-ink py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-content px-4 sm:px-8">
        <EditorialHeader
          index="09"
          label="Correspondence"
          title="Let’s Build Something Meaningful."
          description="Open to internships, research collaborations, open-source initiatives, and thoughtful engineering conversations."
          inverted
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact ledger */}
          <dl className="divide-y-2 divide-paper/20 border-y-2 border-paper/20 lg:col-span-5">
            <div className="py-6">
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-accent-soft">
                Primary Email
              </dt>
              <dd className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.socials.email}`}
                  translate="no"
                  className="break-all font-display text-xl font-bold text-paper underline decoration-2 underline-offset-4 transition-colors hover:text-accent-soft"
                >
                  {PERSONAL_INFO.socials.email}
                </a>
                <button
                  type="button"
                  onClick={() => copyEmail(PERSONAL_INFO.socials.email)}
                  aria-label="Copy primary email address"
                  className="inline-flex items-center gap-1.5 border-2 border-paper/40 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] text-paper transition-colors hover:border-accent hover:bg-accent hover:text-white"
                >
                  {copiedEmail === PERSONAL_INFO.socials.email ? (
                    <>
                      <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} strokeWidth={2.2} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </dd>
            </div>

            <div className="py-6">
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-accent-soft">
                Personal Email
              </dt>
              <dd className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.socials.altEmail}`}
                  translate="no"
                  className="break-all font-display text-xl font-bold text-paper underline decoration-2 underline-offset-4 transition-colors hover:text-accent-soft"
                >
                  {PERSONAL_INFO.socials.altEmail}
                </a>
                <button
                  type="button"
                  onClick={() => copyEmail(PERSONAL_INFO.socials.altEmail)}
                  aria-label="Copy personal email address"
                  className="inline-flex items-center gap-1.5 border-2 border-paper/40 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] text-paper transition-colors hover:border-accent hover:bg-accent hover:text-white"
                >
                  {copiedEmail === PERSONAL_INFO.socials.altEmail ? (
                    <>
                      <Check size={12} strokeWidth={2.5} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} strokeWidth={2.2} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </dd>
            </div>

            <div className="py-6">
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-accent-soft">
                Telephone
              </dt>
              <dd className="mt-2">
                <a
                  href={`tel:${PERSONAL_INFO.socials.phone.replace(/[^+\d]/g, '')}`}
                  className="tabular-nums font-display text-xl font-bold text-paper transition-colors hover:text-accent-soft"
                >
                  {PERSONAL_INFO.socials.phone}
                </a>
              </dd>
            </div>

            <div className="py-6">
              <dt className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-accent-soft">
                Location
              </dt>
              <dd className="mt-2 font-display text-xl font-bold text-paper">
                Bangalore, Karnataka, India
              </dd>
            </div>
          </dl>

          {/* Editorial Contact Form */}
          <div className="lg:col-span-7">
            {status === 'sent' ? (
              <div
                role="status"
                aria-live="polite"
                className="border-4 border-paper bg-paper p-8 text-ink shadow-bp-accent sm:p-10"
              >
                <span className="bp-badge-accent">Sent</span>
                <h3 className="mt-4 font-display text-3xl font-bold text-ink">
                  Message Received
                </h3>
                <p className="mt-3 max-w-[46ch] text-base leading-[1.75] text-ink-soft">
                  Thank you for writing. Your note has been delivered and I will reply by email soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="bp-btn-primary mt-8"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div aria-live="polite">
                  {status === 'error' ? (
                    <div role="alert" className="bp-alert-error">
                      Unable to send message. Check your connection and try again, or email{' '}
                      <a
                        href={`mailto:${PERSONAL_INFO.socials.email}`}
                        translate="no"
                        className="underline underline-offset-4"
                      >
                        {PERSONAL_INFO.socials.email}
                      </a>{' '}
                      directly.
                    </div>
                  ) : null}
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-[11px] font-extrabold uppercase tracking-[0.16em] text-paper"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      autoComplete="name"
                      placeholder="Alex Rivera…"
                      required
                      className="bp-input-dark"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-[11px] font-extrabold uppercase tracking-[0.16em] text-paper"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      inputMode="email"
                      spellCheck={false}
                      value={formState.email}
                      onChange={handleChange}
                      autoComplete="email"
                      placeholder="alex@example.com…"
                      required
                      className="bp-input-dark"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-[11px] font-extrabold uppercase tracking-[0.16em] text-paper"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Share details about your project, research, or inquiry…"
                    required
                    className="bp-input-dark min-h-[160px] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2.5 border-4 border-paper bg-accent px-8 py-4 text-[13px] font-extrabold uppercase tracking-[0.14em] text-white transition-colors hover:bg-paper hover:text-ink disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} strokeWidth={2.3} aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
