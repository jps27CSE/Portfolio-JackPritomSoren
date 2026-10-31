'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import SectionHeader from '@/components/primitives/SectionHeader';
import { EASE, EASE_IO } from '@/lib/motion';
import { certifications, education, experience } from '@/lib/data';
import { useMediaQuery } from '@/lib/utils';


/* ------------------------------------------------------------------ *
 * Roles — a stacked ledger. A spine runs down the left edge and fills
 * with scroll position; each role ignites its node as it crosses the
 * middle of the viewport. Ghost index numerals sit in the margin.
 * ------------------------------------------------------------------ */
function RoleLedger() {
  const railRef = useRef(null);
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 0.8', 'end 0.45'],
  });
  const fill = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <ol ref={railRef} className="relative mt-14">
      {/* Spine */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 top-0 w-px bg-hairline-2 md:left-[5px]"
      >
        <motion.div
          className="absolute inset-x-0 top-0 origin-top"
          style={{
            height: reduce ? '100%' : fill,
            backgroundImage: 'linear-gradient(180deg, var(--violet), var(--fuchsia))',
          }}
        />
      </div>

      {experience.map((role, i) => (
        <RoleEntry key={`${role.company}-${role.period}`} role={role} index={i} />
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ *
 * A single ledger entry
 * ------------------------------------------------------------------ */
function RoleEntry({ role, index }) {
  const ref = useRef(null);

  // Fires once the entry crosses the middle band of the viewport.
  const lit = useInView(ref, { margin: '0px 0px -42% 0px' });
  const bullets = role.achievements ?? [];
  const ghost = String(index + 1).padStart(2, '0');

  return (
    <motion.li
      ref={ref}
      className="group relative pl-8 md:pl-14"
      initial={{ opacity: 0, y: 28 }}
      animate={lit ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: EASE }}
    >
      {/* Spine node — hollow until lit, then solid with a ping ring */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-2 h-3 w-3 -translate-x-1/2 rounded-full border transition-colors duration-500 md:left-[5px] ${
          lit ? 'border-fuchsia bg-fuchsia' : 'border-hairline-2 bg-paper-2'
        }`}
      >
        {lit && (
          <motion.span
            className="absolute inset-0 rounded-full border border-fuchsia"
            initial={{ opacity: 0.85, scale: 1 }}
            animate={{ opacity: 0, scale: 2.4 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />
        )}
      </span>

      <div className="grid gap-x-10 gap-y-6 border-t border-hairline py-10 md:grid-cols-12">
        {/* Ghost index in the margin */}
        <span
          aria-hidden="true"
          className="hidden select-none font-display text-[length:clamp(3.5rem,6vw,7rem)] font-semibold leading-[0.78] tracking-[-0.06em] text-ink/[0.07] transition-colors duration-700 group-hover:text-fuchsia/15 md:col-span-2 md:block"
        >
          {ghost}
        </span>

        {/* Period */}
        <div className="md:col-span-3">
          <p
            className={`section-label inline-flex items-center gap-2 transition-colors duration-500 ${
              lit ? 'text-ink' : 'text-ink-3'
            }`}
          >
            {role.current && (
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-ok opacity-60 animate-ping-soft" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ok" />
              </span>
            )}
            {role.period}
          </p>
          <p className="section-label mt-2">{role.location}</p>
        </div>

        {/* Role */}
        <div className="md:col-span-7">
          <h3 className="font-display text-[length:clamp(1.5rem,1.1rem+1.6vw,2.5rem)] leading-[1.05] tracking-[-0.03em] text-ink">
            {role.position}
          </h3>
          <p className="duotone duotone-shimmer mt-2 text-base font-medium">{role.company}</p>

          {bullets.length > 0 && (
            <ol className="mt-8 border-t border-hairline">
              {bullets.map((item, bi) => (
                <motion.li
                  key={item}
                  className="group/line flex gap-4 border-b border-hairline py-3.5 transition-colors duration-300 hover:bg-paper md:gap-6"
                  initial={{ opacity: 0, x: -8 }}
                  animate={lit ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.2 + bi * 0.09 }}
                >
                  <span className="section-label w-6 shrink-0 pt-1 text-ink-3">
                    {String(bi + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[0.9375rem] leading-relaxed text-ink-2">{item}</span>
                </motion.li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </motion.li>
  );
}

/* ------------------------------------------------------------------ *
 * Education + Certifications
 * ------------------------------------------------------------------ */
export default function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 border-y border-hairline bg-paper-2 py-rhythm">
      <div className="shell">
        <SectionHeader
          id="experience"
          title={['Where I have', 'worked &', 'studied.']}
          lede="Independent, remote full-stack engineering since 2024 — alongside a production role at Square Health, a Cisco certification, and a computer science degree."
        />

        <RoleLedger />

        {/* Education */}
        <div className="mt-24 grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <p className="section-label mb-8">Education</p>
            <ol className="border-t border-hairline">
              {education.map((edu, i) => (
                <motion.li
                  key={edu.degree}
                  className="group grid grid-cols-[auto_1fr] items-baseline gap-x-6 border-b border-hairline py-6 transition-colors duration-300 hover:bg-paper"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.65, ease: EASE, delay: i * 0.07 }}
                >
                  <span className="section-label w-10 text-ink-3 transition-colors duration-300 group-hover:text-fuchsia">
                    {edu.year}
                  </span>
                  <div>
                    <h3 className="font-display text-lg leading-snug tracking-[-0.02em] text-ink">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-ink-2">{edu.institution}</p>
                    <p className="section-label mt-1">{edu.location}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Certifications */}
          <div className="md:col-span-4 md:col-start-9">
            <p className="section-label mb-8">Certifications</p>
            <ul className="space-y-4">
              {certifications.map((cert, i) => (
                <motion.li
                  key={cert.title}
                  className="group border border-hairline bg-paper p-5 transition-colors duration-300 hover:border-ink"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.65, ease: EASE, delay: i * 0.07 }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-base leading-snug tracking-[-0.02em] text-ink">
                      {cert.title}
                    </h3>
                    <span className="chip shrink-0 border-ok/40 px-2 py-0.5 text-[0.6875rem] text-ok">
                      Verified
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-ink-2">{cert.issuer}</p>
                  <p className="section-label mt-3">{cert.year}</p>
                </motion.li>
              ))}
            </ul>

            {/* Stack rail */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: EASE_IO }}
            >
              <p className="section-label mb-3">Daily drivers</p>
              <p className="text-sm leading-relaxed text-ink-2">
                TypeScript, React and Next.js on the front; Node, NestJS, Spring Boot and Supabase
                behind it. Docker and GitHub Actions to ship.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
