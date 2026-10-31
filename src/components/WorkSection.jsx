'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeader from '@/components/primitives/SectionHeader';
import { EASE, EASE_IO } from '@/lib/motion';
import { projectFilters, projects } from '@/lib/data';
import { useMediaQuery } from '@/lib/utils';

/* ------------------------------------------------------------------ *
 * Work — a numbered index. On a fine pointer, hovering a row floats its
 * preview beside the cursor; on touch and narrow screens the rows expand
 * in place instead.
 * ------------------------------------------------------------------ */
export default function WorkSection() {
  const [filter, setFilter] = useState('All');
  const [hovered, setHovered] = useState(null);
  const [openRow, setOpenRow] = useState(null);
  const previewRef = useRef(null);
  const wrapRef = useRef(null);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');

  const list = projects.filter((p) => (filter === 'All' ? true : p.tags.includes(filter)));

  function onPointerMove(e) {
    const preview = previewRef.current;
    if (!preview) return;
    const pad = 28;
    const x = Math.min(Math.max(e.clientX + pad, pad), window.innerWidth - preview.offsetWidth - pad);
    const y = Math.min(
      Math.max(e.clientY - preview.offsetHeight / 2, pad),
      window.innerHeight - preview.offsetHeight - pad
    );
    preview.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  return (
    <section id="work" className="scroll-mt-24 py-rhythm">
      <div className="shell" ref={wrapRef} onPointerMove={canHover ? onPointerMove : undefined}>
        <SectionHeader
          id="work"
          title={['Selected', 'work.']}
          lede={`${projects.length} builds across the web — shipped products, published packages, and browser extensions.`}
        />

        {/* Filters */}
        <div className="mt-12 flex flex-wrap items-center gap-2">
          {projectFilters.map((f) => {
            const count = f === 'All' ? projects.length : projects.filter((p) => p.tags.includes(f)).length;
            const on = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFilter(f);
                  setHovered(null);
                  setOpenRow(null);
                }}
                aria-pressed={on}
                className={`group relative flex items-center gap-2 border px-3 py-1.5 text-[0.8125rem] transition-colors duration-300 ${
                  on
                    ? 'border-ink bg-ink text-paper'
                    : 'border-hairline text-ink-2 hover:border-ink hover:text-ink'
                }`}
              >
                {f}
                <span className={`section-label ${on ? 'text-paper/60' : 'text-ink-3'}`}>
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Index rows */}
        <ul className="mt-10 border-t border-hairline">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={filter}
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.045 } }, hidden: {} }}
              className="border-t border-hairline"
            >
              {list.map((project, i) => {
                const isOpen = openRow === project.id;
                return (
                  <motion.li
                    key={project.id}
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                    }}
                    className="group border-b border-hairline"
                    onPointerEnter={() => canHover && setHovered(project)}
                    onPointerLeave={() => canHover && setHovered(null)}
                  >
                    <div className="flex w-full flex-wrap items-center gap-4 md:gap-8 md:py-6">
                      <span className="section-label w-8 shrink-0 tabular-nums transition-colors duration-300 group-hover:text-fuchsia">
                        {String(i + 1).padStart(2, '0')}
                      </span>

                      <span className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => setOpenRow(isOpen ? null : project.id)}
                          aria-expanded={isOpen}
                          className="block text-left"
                        >
                          <span className="block font-display text-[length:clamp(1.35rem,1rem+1.5vw,2.25rem)] leading-[1.05] tracking-[-0.03em] text-ink transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-2">
                            {project.title}
                          </span>
                        </button>
                      </span>

                      <span className="section-label hidden shrink-0 sm:block">
                        {project.tags.join(' · ')}
                      </span>

                      {/* Links stay mounted so they are crawlable and
                          keyboard reachable without expanding the row. */}
                      <span className="flex shrink-0 items-center gap-2">
                        <a
                          href={project.previewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="Open"
                          aria-label={`${project.title} — live preview`}
                          className="inline-flex min-h-11 items-center gap-1.5 border border-hairline px-3 text-[0.75rem] text-ink-2 transition-colors duration-300 hover:border-ink hover:text-ink"
                        >
                          Preview
                          <span aria-hidden="true" className="arrow arrow-out">
                            ↗
                          </span>
                        </a>
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="Source"
                          aria-label={`${project.title} — source code`}
                          className="inline-flex min-h-11 items-center gap-1.5 border border-hairline px-3 text-[0.75rem] text-ink-2 transition-colors duration-300 hover:border-ink hover:text-ink"
                        >
                          Source
                        </a>
                      </span>

                      <button
                        type="button"
                        onClick={() => setOpenRow(isOpen ? null : project.id)}
                        aria-expanded={isOpen}
                        aria-label={isOpen ? `Collapse ${project.title}` : `Expand ${project.title}`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center border border-hairline text-ink transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:border-ink"
                      >
                        <span
                          aria-hidden="true"
                          className={`text-lg leading-none transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                            isOpen ? 'rotate-45 border-ink' : ''
                          }`}
                        >
                          +
                        </span>
                      </button>
                    </div>

                    {/* Expanded detail — description and preview image only,
                        so the heavy media stays unmounted until asked for. */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: EASE_IO }}
                          className="overflow-hidden"
                        >
                          <div className="grid gap-6 pb-8 pl-12 md:grid-cols-12 md:gap-8 md:pl-16">
                            <div className="relative aspect-[16/10] overflow-hidden border border-hairline bg-surface md:col-span-5">
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 40vw"
                                className="object-cover object-top"
                              />
                            </div>
                            <p className="max-w-prose self-center text-[0.9375rem] leading-relaxed text-ink-2 md:col-span-7">
                              {project.description}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </ul>

        {/* Desktop floating preview follows the cursor */}
        {canHover && (
          <div ref={previewRef} className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.94 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="relative h-[19rem] w-[26rem] overflow-hidden border border-hairline bg-surface shadow-[0_40px_90px_-50px_rgba(18,16,14,0.6)]"
            >
              <AnimatePresence mode="wait">
                {hovered && (
                  <motion.div
                    key={hovered.id}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={hovered.image}
                      alt=""
                      fill
                      sizes="26rem"
                      className="object-cover object-top"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {hovered && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-12">
                  <p className="section-label text-paper/70">{hovered.tags.join(' · ')}</p>
                  <p className="mt-1 text-sm font-medium leading-snug text-paper">
                    {hovered.title}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
