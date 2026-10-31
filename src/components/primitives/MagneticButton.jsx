'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery } from '@/lib/utils';

const SPRING = { stiffness: 260, damping: 22, mass: 0.4 };

/**
 * A button that leans toward the pointer.
 *
 * Disabled on coarse pointers and when the user prefers reduced motion —
 * a magnetic target is meaningless without a cursor, and unwanted with
 * motion sensitivity.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  href,
  onClick,
  cursor,
  ...rest
}) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const active = canHover && !reduce;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, SPRING);
  const y = useSpring(my, SPRING);

  function onPointerMove(e) {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    my.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function reset() {
    setNear(false);
    mx.set(0);
    my.set(0);
  }

  const inner = (
    <motion.span
      ref={ref}
      className={`inline-flex ${className}`}
      style={active ? { x, y } : undefined}
      onPointerMove={onPointerMove}
      onPointerEnter={() => active && setNear(true)}
      onPointerLeave={reset}
      onFocus={() => setNear(true)}
      onBlur={reset}
      animate={{ scale: near ? 1.03 : 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      data-cursor={cursor}
      {...rest}
    >
      {children}
    </motion.span>
  );

  if (href) {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        className="inline-flex"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-flex">
      {inner}
    </button>
  );
}
