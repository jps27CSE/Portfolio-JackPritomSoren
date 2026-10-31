'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { EASE, VIEWPORT } from '@/lib/motion';
import { identity, marqueeBands, navLinks, socials } from '@/lib/data';
import { useMediaQuery } from '@/lib/utils';

const WORDMARK = `${identity.first} ${identity.last}`.toUpperCase();

/**
 * The oversized wordmark. On fine pointers each letter springs away from
 * the cursor with a smoothstep falloff, so the name behaves like a
 * surface rather than text. On touch it waves once when scrolled into view.
 */
function GiantWordmark() {
  const ref = useRef(null);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const interactive = canHover && !reduce;

  const letters = [...WORDMARK, '.'];

  useEffect(() => {
    const root = ref.current;
    if (!interactive || !root) return;

    const nodes = Array.from(root.querySelectorAll('[data-l]'));
    const current = nodes.map(() => 0);
    const target = nodes.map(() => 0);
    let frame = 0;

    function tick() {
      let moving = false;
      nodes.forEach((node, i) => {
        current[i] += (target[i] - current[i]) * 0.14;
        if (Math.abs(target[i] - current[i]) > 0.001) moving = true;
        node.style.setProperty('--k', current[i].toFixed(3));
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
    }

    function kick() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function onMove(e) {
      const reach = 0.22 * root.getBoundingClientRect().width;
      nodes.forEach((node, i) => {
        const box = node.getBoundingClientRect();
        const d = Math.abs(e.clientX - (box.left + box.width / 2)) / reach;
        const t = Math.max(0, 1 - d);
        target[i] = t * t * (3 - 2 * t);
      });
      kick();
    }

    function onLeave() {
      target.fill(0);
      kick();
    }

    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    return () => {
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, [interactive]);

  /* Touch: one-shot wave on entry */
  useEffect(() => {
    const root = ref.current;
    if (interactive || reduce || !root) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          root.setAttribute('data-wave', '');
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(root);
    return () => io.disconnect();
  }, [interactive, reduce]);

  return (
    <div
      ref={ref}
      aria-label={WORDMARK}
      className="flex select-none flex-wrap justify-center leading-[0.8]"
    >
      {letters.map((char, i) =>
        char === ' ' ? (
          <span key={i} className="w-[0.28em]" aria-hidden="true" />
        ) : (
          <span
            key={i}
            data-l
            aria-hidden="true"
            className="inline-block will-change-transform"
            style={{
              '--i': i,
              '--k': 0,
              transformOrigin: '50% 100%',
              transform: 'translate3d(0, calc(var(--k) * -0.07em), 0) scaleY(calc(1 + var(--k) * 0.16))',
              color: char === '.' ? 'var(--fuchsia)' : undefined,
            }}
          >
            {char}
          </span>
        )
      )}
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-hairline bg-paper-2 grain">
      <div className="shell relative z-10 py-rhythm">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.7, ease: EASE }}
              className="font-display text-[length:clamp(1.75rem,1rem+2.5vw,3rem)] leading-[1.02] tracking-[-0.03em] text-ink"
            >
              Have something worth building?
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
              className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-ink-2"
            >
              I&apos;m open to full-stack roles, remote project work, and long-term product
              partnerships. Based in {identity.location}.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.7, ease: EASE, delay: 0.14 }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor={s.cursor}
                  className="chip transition-colors duration-300 hover:border-ink hover:text-ink"
                >
                  {s.label}
                  <span aria-hidden="true" className="arrow arrow-out text-ink-3">
                    ↗
                  </span>
                </a>
              ))}
            </motion.div>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="section-label mb-4">Index</p>
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="link-underline group inline-flex items-center gap-2 py-1 text-sm text-ink-2 hover:text-ink"
                  >
                    {link.title}
                    <span aria-hidden="true" className="arrow arrow-out opacity-0 transition-opacity group-hover:opacity-100">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="section-label mb-4">Elsewhere</p>
            <ul className="space-y-1">
              {marqueeBands.map((band) => (
                <li key={band} className="text-sm text-ink-3">
                  {band}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant wordmark */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.1, ease: EASE }}
          className="mt-rhythm border-t border-hairline pt-10"
        >
          <span className="block w-full font-display font-semibold uppercase tracking-[-0.055em] text-ink/90 text-[clamp(2.5rem,11.5vw,10rem)]">
            <GiantWordmark />
          </span>
        </motion.div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 border-t border-hairline pt-6 sm:flex-row sm:items-center">
          <p className="section-label">
            © {year} {identity.first} {identity.last}
          </p>
          <p className="section-label">Built with Next.js &amp; Framer Motion</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            data-cursor="Back to top"
            className="group inline-flex min-h-11 items-center gap-2 text-sm text-ink-2 transition-colors hover:text-ink"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center border border-hairline-2 transition-colors duration-300 group-hover:border-ink"
            >
              ↑
            </span>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
