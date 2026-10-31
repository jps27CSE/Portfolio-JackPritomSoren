'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from '@/lib/motion';
import { contact, identity, socials } from '@/lib/data';

const STATUS = {
  idle: '',
  sending: '',
  sent: 'Sent — thank you.',
  error: 'Failed — please try again.',
};

export default function ContactSection() {
  const [status, setStatus] = useState('idle');
  const formRef = useRef(null);

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        body: new FormData(e.target),
        headers: { Accept: 'application/json' },
      });

      if (!res.ok) throw new Error(`Formspree ${res.status}`);

      formRef.current?.reset();
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-ink py-rhythm text-paper">
      <div className="shell">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          {/* Pitch */}
          <div className="md:col-span-5">
            <motion.p
              className="section-label text-paper/50"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              § Contact
            </motion.p>

            <h2 className="mt-6 display-lg text-paper">
              <span className="split-line" style={{ perspective: '900px' }}>
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: '110%', rotateX: -38, opacity: 0 }}
                  whileInView={{ y: '0%', rotateX: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  Let&apos;s talk.
                </motion.span>
              </span>
            </h2>

            <motion.p
              className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-paper/70"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.12 }}
            >
              {contact.subheading}
            </motion.p>

            <motion.ul
              className="mt-10 flex flex-wrap gap-2"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {socials.map((s) => (
                <motion.li
                  key={s.label}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                  }}
                >
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor={s.cursor}
                    className="inline-flex items-center gap-2 border border-paper/20 px-3 py-1.5 text-[0.8125rem] text-paper/75 transition-colors duration-300 hover:border-paper hover:text-paper"
                  >
                    {s.label}
                    <span aria-hidden="true" className="arrow arrow-out">
                      ↗
                    </span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              className="mt-12 border-t border-paper/15 pt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            >
              <p className="section-label text-paper/40">Based in</p>
              <p className="mt-1.5 text-sm text-paper/80">{identity.location}</p>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div
            className="md:col-span-6 md:col-start-7"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.08 }}
          >
            <form ref={formRef} onSubmit={onSubmit} className="border border-paper/15 p-6 md:p-8">
              <p className="section-label text-paper/40">Send a note</p>

              <div className="mt-8 space-y-6">
                <Field label="Your name" name="name" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Subject" name="subject" required />
                <TextArea label="Message" name="message" required />
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-6">
                <p aria-live="polite" className="text-[0.8125rem] text-paper/70">
                  {STATUS[status] || (status === 'sending' ? 'Sending your message…' : '')}
                </p>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  data-cursor="Send"
                  className="group relative inline-flex min-h-12 items-center gap-2.5 overflow-hidden border-0 bg-paper px-6 py-3.5 text-sm font-medium text-ink transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-wait disabled:opacity-60"
                >
                  <span className="relative z-10">{status === 'sending' ? 'Sending' : 'Send message'}</span>
                  <span aria-hidden="true" className="arrow arrow-nudge relative z-10">
                    →
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {status === 'sent' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: EASE }}
            role="status"
            className="pointer-events-none fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 border border-paper/20 bg-ink px-5 py-3 text-sm text-paper"
          >
            Thanks — I&apos;ll reply shortly.
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Fields
 * ------------------------------------------------------------------ */
const base =
  'w-full border-0 border-b border-paper/25 bg-transparent pb-3 pt-2 text-sm text-paper placeholder:text-paper/35 transition-colors duration-300 focus:border-paper focus:outline-none';

function Field({ label, name, type = 'text', required = false }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="section-label mb-1 text-paper/45">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className={base}
        style={{ colorScheme: 'dark' }}
      />
    </div>
  );
}

function TextArea({ label, name, required = false }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="section-label mb-1 text-paper/45">
        {label}
      </label>
      <textarea id={name} name={name} rows={5} required={required} className={`${base} resize-y`} />
    </div>
  );
}
