'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { EASE, EASE_IO } from '@/lib/motion';
import { floatingTechs, identity, marqueeBands, roles, socials } from '@/lib/data';
import { MarqueeBand } from '@/components/primitives/Marquee';
import MagneticButton from '@/components/primitives/MagneticButton';
import { useMediaQuery } from '@/lib/utils';

/* ------------------------------------------------------------------ *
 * Typed rotator
 *
 * A single self-rescheduling state machine — type, hold, delete, gap.
 * Every word is stacked into the same grid cell as an invisible sibling,
 * so the cell reserves the widest word and the line never reflows.
 * ------------------------------------------------------------------ */
const TYPE_MS = 70;
const DELETE_MS = 32;
const HOLD_MS = 2300;
const GAP_MS = 280;
const START_MS = 60;

function TypedRoles() {
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setWordIndex(0);
      setCharCount(roles[0].length);
      return;
    }

    let timer;
    let visible = true;
    let word = 0;
    let chars = 0;
    let phase = 'type';

    function step() {
      if (!visible || document.hidden) return;

      let delay = TYPE_MS;

      if (phase === 'hold') {
        phase = 'delete';
        delay = 30;
      } else if (phase === 'delete') {
        chars -= 1;
        if (chars <= 0) {
          chars = 0;
          word = (word + 1) % roles.length;
          setWordIndex(word);
          phase = 'type';
          delay = GAP_MS;
        } else {
          delay = DELETE_MS;
        }
      } else {
        chars += 1;
        if (chars >= roles[word].length) {
          phase = 'hold';
          delay = HOLD_MS;
        }
      }

      setCharCount(chars);
      timer = setTimeout(step, delay);
    }

    function restart() {
      visible = !document.hidden;
      clearTimeout(timer);
      if (visible) timer = setTimeout(step, START_MS);
    }

    timer = setTimeout(step, START_MS);
    document.addEventListener('visibilitychange', restart);

    return () => {
      visible = false;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', restart);
    };
  }, [reduce]);

  const current = roles[wordIndex];

  return (
    <span className="relative inline-grid align-baseline text-left">
      <span className="sr-only">{roles.join(', ')}</span>

      {/* Invisible siblings reserve the widest word's width. */}
      {roles.map((r) => (
        <span
          key={r}
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 whitespace-nowrap"
        >
          {r}
          <span className="caret" />
        </span>
      ))}

      <span
        aria-hidden="true"
        className="duotone duotone-shimmer col-start-1 row-start-1 whitespace-nowrap"
      >
        {current.slice(0, reduce ? current.length : charCount)}
        <span className="caret" />
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ *
 * Portrait — 3D tilt driven by the pointer, inner image counter-parallax
 * ------------------------------------------------------------------ */
function Portrait() {
  const wrapRef = useRef(null);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const tilt = canHover && !reduce;

  const [px, setPx] = useState(0);
  const [py, setPy] = useState(0);

  // Springs are always instantiated; we just read them as zero when tilt is off.
  const springCfg = { stiffness: 150, damping: 20, mass: 0.5 };
  const springX = useSpring(px, springCfg);
  const springY = useSpring(py, springCfg);

  const rotY = tilt ? springX * 9 : 0;
  const rotX = tilt ? springY * -7 : 0;
  const imgX = tilt ? springX * -14 : 0;
  const imgY = tilt ? springY * -14 : 0;

  function onPointerMove(e) {
    if (!tilt || e.pointerType !== 'mouse' || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    setPx((e.clientX - r.left) / r.width - 0.5);
    setPy((e.clientY - r.top) / r.height - 0.5);
  }

  function reset() {
    setPx(0);
    setPy(0);
  }

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto aspect-[4/5] w-full max-w-[20rem] select-none sm:max-w-[24rem] lg:max-w-none"
      style={{ perspective: '1200px' }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      {/* Accent slab peeking out behind the print */}
      <motion.div
        aria-hidden="true"
        className="absolute -bottom-3 -right-3 -top-3 -z-10 bg-violet sm:-bottom-4 sm:-right-4 sm:-top-4"
        animate={reduce ? undefined : { rotate: [-2.5, -1.5, -2.5] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        style={{ rotate: -2 }}
      />

      <motion.div
        className="relative h-full w-full overflow-hidden border border-hairline-2 bg-surface shadow-[0_50px_90px_-60px_rgba(18,16,14,0.65)]"
        style={{ rotateY: rotY, rotateX: rotX }}
      >
        <motion.div
          className="h-full w-full"
          style={{ x: imgX, y: imgY, scale: tilt ? 1.06 : 1 }}
        >
          <Image
            src="/images/pp.png"
            alt={`${identity.first} ${identity.last}`}
            fill
            priority
            sizes="(max-width: 640px) 20rem, (max-width: 1024px) 24rem, 26rem"
            className="object-cover object-center"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-multiply"
          style={{
            backgroundImage:
              'linear-gradient(200deg, rgba(109,40,217,0.14), transparent 45%, rgba(192,38,211,0.12))',
          }}
        />
      </motion.div>

      {/* Orbiting tech chips */}
      {floatingTechs.map((tech) => (
        <motion.div
          key={tech.label}
          className="absolute hidden items-center gap-2 border border-hairline-2 bg-paper px-2.5 py-1.5 text-xs font-medium text-ink shadow-[0_10px_28px_-18px_rgba(18,16,14,0.7)] lg:flex"
          style={{ left: tech.x, top: tech.y }}
          animate={reduce ? undefined : { y: [0, -9, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: tech.i * 0.6 }}
        >
          {/* Local SVG — next/image rejects SVG sources with a 400, so
              these bypass the optimiser. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tech.icon} alt="" width={16} height={16} aria-hidden="true" />
          {tech.label}
        </motion.div>
      ))}

      {/* Role badge */}
      <motion.div
        className="absolute -bottom-4 -left-2 border border-hairline bg-ink px-4 py-2.5 text-xs font-medium text-paper shadow-[0_18px_44px_-28px_rgba(18,16,14,0.9)] sm:-left-5"
        initial={{ opacity: 0, rotate: -6, y: 14 }}
        animate={{ opacity: 1, rotate: -2, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.85 }}
      >
        {identity.role}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Hero
 * ------------------------------------------------------------------ */
export default function HeroSection() {
  const sectionRef = useRef(null);
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  // Keep the hero fully crisp while the user is only slightly scrolled;
  // only begin fading once a meaningful amount of the section has passed.
  const contentOpacity = useTransform(scrollYProgress, [0.3, 1], [1, 0]);

  return (
    <section ref={sectionRef} id="hero" className="relative overflow-hidden pb-0 pt-28 md:pt-36">
      {/* Accent field — a soft duotone wash, no canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            'radial-gradient(46rem 30rem at 78% 16%, rgba(109,40,217,0.10), transparent 62%), radial-gradient(38rem 26rem at 6% 80%, rgba(192,38,211,0.09), transparent 60%)',
        }}
      />

      <motion.div
        className="shell grid items-center gap-16 lg:grid-cols-12 lg:gap-10"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        {/* ---- Statement ---- */}
        <div className="lg:col-span-7">
          <motion.p
            className="section-label flex items-center gap-2.5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-ok opacity-60 animate-ping-soft" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
            </span>
            {identity.availability} · {identity.location}
          </motion.p>

          <h1 className="mt-6 display-xl font-medium">
            <span className="split-line" style={{ perspective: '1000px' }}>
              <motion.span
                className="block will-change-transform"
                initial={{ y: '110%', rotateX: -40, opacity: 0 }}
                animate={{ y: '0%', rotateX: 0, opacity: 1 }}
                transition={{ duration: 1.05, ease: EASE, delay: 0.12 }}
              >
                {identity.first}
              </motion.span>
            </span>
            <span className="split-line" style={{ perspective: '1000px' }}>
              <motion.span
                className="duotone duotone-shimmer block will-change-transform"
                initial={{ y: '110%', rotateX: -40, opacity: 0 }}
                animate={{ y: '0%', rotateX: 0, opacity: 1 }}
                transition={{ duration: 1.05, ease: EASE, delay: 0.2 }}
              >
                {identity.last}
                <span className="text-ink">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="mt-7 flex flex-wrap items-baseline gap-x-3 font-display text-[length:clamp(1.5rem,1rem+2vw,2.75rem)] leading-tight tracking-[-0.03em]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.34 }}
          >
            <span className="text-ink-3">I build as a</span>
            <TypedRoles />
          </motion.p>

          <motion.p
            className="lead mt-6 max-w-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.42 }}
          >
            {identity.bio}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
          >
            <MagneticButton href="#contact" className="btn btn-accent btn-wipe" cursor="Say hello">
              Start a project
              <span aria-hidden="true" className="arrow arrow-nudge">
                →
              </span>
            </MagneticButton>

            <MagneticButton href={identity.resumeUrl} className="btn btn-ghost" cursor="Download">
              Résumé
              <svg
                aria-hidden="true"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </MagneticButton>
          </motion.div>

          <motion.ul
            className="mt-10 flex flex-wrap items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.62 }}
          >
            <li className="section-label pr-2">Elsewhere</li>
            {socials.map((s) => (
              <li key={s.label}>
                <a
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
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ---- Print ---- */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.28 }}
        >
          <Portrait />
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="group mt-16 block md:mt-28"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE_IO, delay: 0.9 }}
        aria-label="Scroll to about"
      >
        <span className="shell flex items-center gap-3">
          <span className="section-label transition-colors duration-300 group-hover:text-ink">
            Scroll
          </span>
          <span aria-hidden="true" className="relative block h-8 w-px overflow-hidden bg-hairline-2">
            <motion.span
              className="absolute inset-x-0 top-0 h-3 bg-ink"
              animate={reduce ? undefined : { y: ['-100%', '260%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </span>
      </motion.a>

      {/* Statement band */}
      <div className="mt-16 border-y border-hairline py-3 md:mt-24">
        <MarqueeBand
          items={marqueeBands}
          duration={42}
          itemClassName="font-display text-[length:clamp(1.5rem,3.4vw,3rem)] font-medium uppercase tracking-[-0.035em] text-ink"
        />
      </div>
    </section>
  );
}