'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeader from '@/components/primitives/SectionHeader';
import { EASE } from '@/lib/motion';
import { researchPaper } from '@/lib/data';

export default function ResearchSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="research" className="scroll-mt-24 py-rhythm">
      <div className="shell">
        <SectionHeader
          id="research"
          title={['Published', 'research.']}
          lede="Peer-reviewed work on building full-stack social platforms — from data modelling to moderation tooling."
        />

        <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-12">
          {/* Paper preview */}
          <motion.figure
            className="md:col-span-5"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <button
              type="button"
              onClick={() => setOpen(true)}
              data-cursor="Enlarge"
              aria-label={`Enlarge preview of ${researchPaper.title}`}
              className="group relative block w-full overflow-hidden border border-hairline bg-surface text-left"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={researchPaper.image}
                  alt={`Cover of ${researchPaper.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10"
                />
              </div>

              <figcaption className="flex items-center justify-between gap-3 border-t border-hairline px-4 py-3">
                <span className="section-label">{researchPaper.journal}</span>
                <span className="section-label text-fuchsia transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1">
                  Enlarge ↗
                </span>
              </figcaption>
            </button>
          </motion.figure>

          {/* Abstract */}
          <motion.div
            className="md:col-span-6 md:col-start-7"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          >
            <span className="section-label">DOI {researchPaper.doi}</span>

            <h3 className="mt-4 font-display text-[length:clamp(1.5rem,1.1rem+1.8vw,2.5rem)] leading-[1.05] tracking-[-0.03em] text-ink">
              {researchPaper.title}
            </h3>

            <p className="mt-6 max-w-prose text-[0.9375rem] leading-relaxed text-ink-2">
              {researchPaper.abstract}
            </p>

            <ul className="mt-8 border-t border-hairline">
              {researchPaper.points.map((point, i) => (
                <motion.li
                  key={point}
                  className="flex gap-4 border-b border-hairline py-3.5 text-[0.9375rem] leading-relaxed text-ink-2"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.07 }}
                >
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-fuchsia" />
                  {point}
                </motion.li>
              ))}
            </ul>

            <a
              href={researchPaper.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open DOI"
              className="btn btn-accent btn-wipe mt-8"
            >
              Read the full paper
              <span aria-hidden="true" className="arrow arrow-out">
                ↗
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${researchPaper.title} preview`}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-[4/3] w-full max-w-4xl"
            >
              <Image
                src={researchPaper.image}
                alt={researchPaper.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close preview"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-paper/25 text-paper transition-colors duration-300 hover:border-paper"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
