'use client';

import { motion } from 'framer-motion';
import { EASE_IO, VIEWPORT } from '@/lib/motion';
import { sectionIndex } from '@/lib/data';

/**
 * The section masthead: a § index, a hairline that draws in, then the
 * title split across lines. Every section on the page uses this so they
 * all rhyme.
 */
export default function SectionHeader({
  id,
  title,
  lines,
  lede,
  align = 'between',
  className = '',
}) {
  const meta = sectionIndex(id);
  const titleLines = lines ?? (Array.isArray(title) ? title : [title]);

  return (
    <header className={`${className}`}>
      <div
        className={`flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-hairline pb-5 ${
          align === 'between' ? 'justify-between' : 'justify-start'
        }`}
      >
        {meta && (
          <motion.span
            className="section-label shrink-0"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_IO }}
          >
            <span className="text-ink">
              § {meta.current}
            </span>
            <span className="mx-1.5 opacity-40">/</span>
            {meta.total}
          </motion.span>
        )}

        <motion.span
          className="section-label shrink-0"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE_IO, delay: 0.05 }}
        >
          {meta?.label}
        </motion.span>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <h2 className="display-lg">
            {titleLines.map((line, i) => (
              <span className="split-line" key={i} style={{ perspective: '900px' }}>
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: '110%', rotateX: -38, opacity: 0 }}
                  whileInView={{ y: '0%', rotateX: 0, opacity: 1 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.06 + i * 0.09 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>
        </div>

        {lede && (
          <motion.p
            className="lead md:col-span-5"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            {lede}
          </motion.p>
        )}
      </div>
    </header>
  );
}
