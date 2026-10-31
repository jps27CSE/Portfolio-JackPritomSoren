'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeader from '@/components/primitives/SectionHeader';
import { EASE, EASE_IO } from '@/lib/motion';
import { memories } from '@/lib/data';

const AUTOPLAY_MS = 6000;

export default function MemoriesSection() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState({});

  const go = useCallback((next) => {
    setDir(next > index ? 1 : -1);
    setIndex(next);
  }, [index]);

  useEffect(() => {
    if (open) return;
    const t = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % memories.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [open, index]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const current = memories[index];
  const isLoaded = loaded[index];

  return (
    <section id="memories" className="scroll-mt-24 border-y border-hairline bg-paper-2 py-rhythm">
      <div className="shell">
        <SectionHeader
          id="memories"
          title={['Office', 'memories.']}
          lede="A year at Square Health Ltd. — project completion, Pohela Boishakh with the team, and everything in between."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Stage */}
          <div className="lg:col-span-8">
            <button
              type="button"
              onClick={() => setOpen(true)}
              data-cursor="Enlarge"
              aria-label={`Enlarge: ${current.alt}`}
              className="group relative block w-full overflow-hidden border border-hairline bg-paper text-left"
            >
              <div className="relative aspect-[16/10]">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: dir * 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir * -60 }}
                    transition={{ duration: 0.6, ease: EASE_IO }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.src}
                      alt={current.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      onLoad={() => setLoaded((s) => ({ ...s, [index]: true }))}
                      className={`object-cover transition-opacity duration-700 ${
                        isLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Caption scrim */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent"
                />

                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                  <span className="max-w-md text-left text-sm leading-relaxed text-paper/90">
                    {current.alt}
                  </span>
                  <span className="section-label shrink-0 text-paper/60">
                    {String(index + 1).padStart(2, '0')} / {String(memories.length).padStart(2, '0')}
                  </span>
                </span>
              </div>
            </button>
          </div>

          {/* Rail */}
          <div className="lg:col-span-4">
            <p className="section-label mb-5">Select a memory</p>
            <ul className="grid grid-cols-3 gap-2 lg:grid-cols-2">
              {memories.map((m, i) => (
                <li key={m.src}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={m.alt}
                    aria-current={i === index ? 'true' : undefined}
                    className={`group relative block w-full overflow-hidden border transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                      i === index ? 'border-ink' : 'border-hairline hover:border-ink-3'
                    }`}
                  >
                    <span className="relative block aspect-[4/3]">
                      <Image
                        src={m.src}
                        alt=""
                        fill
                        sizes="160px"
                        className={`object-cover transition-all duration-500 ${
                          i === index ? 'opacity-100' : 'opacity-55 group-hover:opacity-85'
                        }`}
                      />
                    </span>
                    <span className="section-label absolute left-2 top-2 bg-paper/85 px-1.5 py-0.5 text-ink backdrop-blur-sm">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-2">
              <button
                type="button"
                onClick={() => go((index - 1 + memories.length) % memories.length)}
                aria-label="Previous memory"
                className="flex h-11 w-11 items-center justify-center border border-hairline text-ink transition-colors duration-300 hover:border-ink"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go((index + 1) % memories.length)}
                aria-label="Next memory"
                className="flex h-11 w-11 items-center justify-center border border-hairline text-ink transition-colors duration-300 hover:border-ink"
              >
                →
              </button>
              <span className="section-label ml-2">Auto-advances every 6s</span>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-ink/92 p-4 backdrop-blur-sm"
          >
            <motion.div
              layoutId={`memory-${index}`}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-[16/10] w-full max-w-4xl overflow-hidden border border-paper/20"
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="92vw"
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

            <p className="absolute inset-x-6 bottom-6 mx-auto max-w-2xl text-center text-sm leading-relaxed text-paper/80">
              {current.alt}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
