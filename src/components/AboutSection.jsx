'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { animate, motion, useInView } from 'framer-motion';
import SectionHeader from '@/components/primitives/SectionHeader';
import { EASE, stagger, staggerItem } from '@/lib/motion';
import { identity, skillCategories, statLine, techStack } from '@/lib/data';

/* ------------------------------------------------------------------ *
 * Count-up figure
 * ------------------------------------------------------------------ */
function StatFigure({ to, suffix = '', label }) {
  const boxRef = useRef(null);
  const textRef = useRef(null);
  const inView = useInView(boxRef, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!inView || !textRef.current) return;
    const node = textRef.current;

    const controls = animate(0, to, {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        const rounded = Math.round(v);
        node.textContent = `${rounded.toLocaleString('en-US')}${rounded >= to ? suffix : ''}`;
      },
    });

    return () => controls.stop();
  }, [inView, to, suffix]);

  return (
    <motion.div
      ref={boxRef}
      className="border-t border-hairline pt-5 transition-colors duration-300 hover:border-ink"
      variants={staggerItem(0)}
    >
      <span
        ref={textRef}
        className="block font-display text-[length:clamp(1.9rem,1.1rem+2.2vw,3.25rem)] leading-none tracking-[-0.04em] text-ink"
      >
        {`0${suffix}`}
      </span>
      <span className="section-label mt-3 block">{label}</span>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ *
 * Skill constellation — a hairline grid that fills cell by cell
 * ------------------------------------------------------------------ */
function SkillConstellation() {
  const [active, setActive] = useState(0);

  return (
    <div
      className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3"
      onPointerLeave={() => setActive(0)}
    >
      {skillCategories.map((cat, i) => (
        <motion.div
          key={cat.title}
          className={`group relative bg-paper p-5 transition-colors duration-500 ${
            active === i ? 'bg-surface' : ''
          }`}
          variants={staggerItem(i % 6, 0.05)}
          onPointerEnter={() => setActive(i)}
        >
          {/* Duotone edge that draws in on the active cell */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100"
            style={{ backgroundImage: 'linear-gradient(90deg, var(--violet), var(--fuchsia))' }}
          />

          <div className="flex items-baseline gap-2.5">
            <span className="section-label text-ink-3">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-display text-lg tracking-[-0.02em] text-ink">{cat.title}</h3>
          </div>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {cat.skills.map((skill) => (
              <li
                key={skill}
                className="border border-hairline px-2 py-0.5 text-[0.75rem] text-ink-2 transition-colors duration-300 group-hover:border-hairline-2 group-hover:text-ink"
              >
                {skill}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * About
 * ------------------------------------------------------------------ */
export default function AboutSection() {
  const stats = [
    { to: statLine.projects, label: 'Projects shipped' },
    { to: statLine.skillAreas, label: 'Skill areas' },
    { to: statLine.courses, label: 'Free courses' },
    { to: statLine.stackIcons, label: 'Stack tools' },
    { to: statLine.subscribers, suffix: '+', label: 'Newsletter readers' },
  ];

  return (
    <section id="about" className="scroll-mt-24 py-rhythm">
      <div className="shell">
        <SectionHeader
          id="about"
          title={['A full-stack', 'engineer who', 'ships.']}
          lede={identity.bio}
        />

        <div className="mt-16 grid gap-14 md:grid-cols-12 md:gap-10">
          {/* Portrait */}
          <motion.figure
            className="md:col-span-4"
            variants={staggerItem(0)}
            initial="hidden"
            whileInView="show"
          >
            <div className="relative overflow-hidden border border-hairline bg-surface">
              <Image
                src="/images/about-image.jpg"
                alt={`${identity.first} ${identity.last}`}
                width={500}
                height={625}
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-12">
                <span className="block text-sm font-medium text-paper">
                  {identity.first} {identity.last}
                </span>
                <span className="section-label mt-0.5 block text-paper/70">{identity.role}</span>
              </figcaption>
            </div>

            <div className="mt-7">
              <p className="section-label mb-3">Toolkit</p>
              <ul className="flex flex-wrap gap-2.5">
                {techStack.map((tech) => (
                  <li key={tech.name}>
                    <span
                      title={tech.name}
                      className="block transition-transform duration-300 hover:scale-125"
                    >
                      {/* skillicons.dev serves SVG. next/image refuses to
                          optimise SVG by default and returns 400, and a
                          1.3 KB icon gains nothing from an optimiser round
                          trip — so this one stays a plain <img>. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://skillicons.dev/icons?i=${tech.icon}`}
                        alt={tech.name}
                        width={24}
                        height={24}
                        loading="lazy"
                        decoding="async"
                        className="h-6 w-6"
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.figure>

          {/* Stats + capabilities */}
          <div className="md:col-span-8 md:pl-4">
            <motion.div
              className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5"
              variants={stagger(0.07, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              {stats.map((s) => (
                <StatFigure key={s.label} to={s.to} suffix={s.suffix ?? ''} label={s.label} />
              ))}
            </motion.div>

            <motion.div
              className="mt-16"
              variants={staggerItem(0)}
              initial="hidden"
              whileInView="show"
            >
              <p className="section-label mb-6">Capabilities</p>
              <SkillConstellation />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
