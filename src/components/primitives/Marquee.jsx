'use client';

import { useEffect, useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { useMediaQuery } from '@/lib/utils';

const wrap = (value, max) => (max > 0 ? (((value % max) + max) % max) : 0);

/**
 * A marquee whose drift reacts to scroll velocity.
 *
 * `speed` is px/second. Scroll and the band speeds up and flips with the
 * direction of travel; settle and it eases back to its base drift.
 *
 * The loop distance is measured from the rendered track (half its width),
 * never hard-coded — a fixed range makes the track jump whenever the
 * content isn't an exact multiple of that number.
 */
function useMarqueeVelocity(speed = 90, boost = 0.35) {
  const baseX = useMotionValue(0);
  const loopWidth = useMotionValue(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, boost], { clamp: false });
  const direction = useRef(1);

  const x = useTransform(baseX, (v) => `${-wrap(v, loopWidth.get())}px`);

  useAnimationFrame((_time, delta) => {
    let moveBy = direction.current * (speed / 1000) * delta;

    const v = velocityFactor.get();
    if (v < 0) direction.current = -1;
    else if (v > 0) direction.current = 1;

    moveBy += direction.current * moveBy * v;
    baseX.set(baseX.get() + moveBy);
  });

  return { x, loopWidth };
}

/**
 * Velocity-reactive horizontal marquee.
 * Children render twice so the loop has no seam.
 */
export default function Marquee({
  children,
  speed = 90,
  reverse = false,
  separator = null,
  className = '',
  itemClassName = '',
  ariaLabel,
}) {
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { x, loopWidth } = useMarqueeVelocity(reverse ? -speed : speed);
  const trackRef = useRef(null);

  // Track the half-width so `x` wraps exactly one copy + separator.
  useEffect(() => {
    const node = trackRef.current;
    if (!node) return;

    const measure = () => loopWidth.set(node.scrollWidth / 2);
    measure();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(node);
    return () => ro.disconnect();
  }, [loopWidth, children]);

  if (reduce) {
    return (
      <div
        className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-3 px-gutter ${className}`}
      >
        <span className={`flex items-center gap-5 ${itemClassName}`}>{children}</span>
        {separator}
      </div>
    );
  }

  return (
    <div className={`marquee-mask relative flex w-full overflow-hidden ${className}`}>
      <motion.div ref={trackRef} className="flex w-max shrink-0 items-center" style={{ x }}>
        <span className={`flex shrink-0 items-center ${itemClassName}`}>{children}</span>
        {separator}
        <span aria-hidden="true" className={`flex shrink-0 items-center ${itemClassName}`}>
          {children}
        </span>
      </motion.div>
      <span className="sr-only">{ariaLabel}</span>
    </div>
  );
}

/**
 * Decorative statement band. Fixed-speed CSS marquee that pauses on
 * hover and degrades to a plain wrapped row under reduced motion.
 */
export function MarqueeBand({
  items,
  separator = '✳',
  duration = 38,
  className = '',
  itemClassName = '',
}) {
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');

  if (reduce) {
    return (
      <div
        className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-6 ${className}`}
      >
        {items.map((item, i) => (
          <span key={item} className="flex items-center gap-5">
            <span className={`whitespace-nowrap ${itemClassName}`}>{item}</span>
            {i < items.length - 1 && (
              <span aria-hidden="true" className="text-violet">
                {separator}
              </span>
            )}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className={`marquee-mask relative flex w-full overflow-hidden py-6 ${className}`}>
      <ul
        className="flex w-max shrink-0 items-center hover:[animation-play-state:paused]"
        style={{ animation: `marquee ${duration}s linear infinite` }}
      >
        {[...items, ...items].map((item, i) => (
          <li key={`${item}-${i}`} className="flex shrink-0 items-center gap-6 px-3">
            <span className={`whitespace-nowrap ${itemClassName}`}>{item}</span>
            <span aria-hidden="true" className="twinkle text-violet" style={{ '--i': i % 6 }}>
              {separator}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
