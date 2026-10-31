'use client';

import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '@/lib/utils';

const IDLE_MS = 1400;
const LERP = 0.2; // ring catch-up per frame

/**
 * Two-part cursor: a dot that tracks the pointer exactly, and a ring that
 * trails it on an exponential lerp.
 *
 * Three rules this file has to respect:
 *
 * 1. `transform` is written by the RAF loop every frame, so it must never
 *    appear in a CSS transition — transitioning a value that changes 60×/s
 *    makes the element permanently chase a stale target and feel detached.
 *    Everything that *should* ease (width, height, colour) lives on inline
 *    styles with their own transition.
 * 2. Sizes are set as inline values rather than conflicting Tailwind width
 *    utilities, whose precedence is stylesheet source order rather than
 *    class-attribute order.
 * 3. Pointer state is compared against a ref before touching React state,
 *    so a mousemove across flat content doesn't re-render on every event.
 */
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const active = canHover && !reduce;

  const [state, setState] = useState('default');
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);
  const [idle, setIdle] = useState(false);
  const [press, setPress] = useState(false);

  /* Only hide the native cursor while this is genuinely usable. The
     attribute is intentionally not `data-cursor` — see globals.css. */
  useEffect(() => {
    const root = document.documentElement;
    if (!active) {
      root.removeAttribute('data-native-cursor');
      return;
    }
    root.setAttribute('data-native-cursor', 'off');
    return () => root.removeAttribute('data-native-cursor');
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let ringX = target.x;
    let ringY = target.y;
    let frame = 0;
    let idleTimer = 0;

    /* Mirrors of React state, for cheap change detection. */
    const current = { state: 'default', label: '', visible: false, idle: false, press: false };
    let last = { ...current };

    const sync = () => {
      for (const key of Object.keys(current)) {
        if (last[key] !== current[key]) {
          last = { ...current };
          if (key === 'state') setState(current.state);
          else if (key === 'label') setLabel(current.label);
          else if (key === 'visible') setVisible(current.visible);
          else if (key === 'idle') setIdle(current.idle);
          else if (key === 'press') setPress(current.press);
        }
      }
    };

    function tick() {
      ringX += (target.x - ringX) * LERP;
      ringY += (target.y - ringY) * LERP;
      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;

      if (Math.abs(target.x - ringX) > 0.1 || Math.abs(target.y - ringY) > 0.1) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    }

    function wake() {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        current.idle = true;
        sync();
      }, IDLE_MS);
    }

    function hitTest(el) {
      if (!el || typeof el.closest !== 'function') return;

      const labelled = el.closest('[data-cursor]');
      /* Guard: never treat the document root as a hotspot, and only accept
         an explicitly authored label — a bare `data-cursor` falls back to
         the generic link state rather than rendering an empty badge. */
      if (labelled && labelled !== document.documentElement && labelled.dataset.cursor) {
        current.label = labelled.dataset.cursor;
        current.state = 'label';
        return;
      }

      if (
        el.closest(
          'input:not([type="button"]), textarea, select, [contenteditable="true"], iframe'
        )
      ) {
        current.label = '';
        current.state = 'text';
        return;
      }

      const control = el.closest(
        'a[href], button, summary, [role="button"], [role="tab"], [role="radio"]'
      );
      if (control) {
        const external = control.tagName === 'A' && control.target === '_blank';
        current.label = external ? '↗' : '';
        current.state = 'link';
        return;
      }

      current.label = '';
      current.state = 'default';
    }

    function onMove(e) {
      target.x = e.clientX;
      target.y = e.clientY;

      current.visible = true;
      current.idle = false;
      sync();
      wake();

      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      if (!frame) frame = requestAnimationFrame(tick);

      hitTest(e.target);
      sync();
    }

    function onLeave() {
      current.visible = false;
      sync();
    }

    function onDown() {
      current.press = true;
      sync();
    }

    function onUp() {
      current.press = false;
      sync();
    }

    function onVisibility() {
      if (document.hidden) onLeave();
    }

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    window.addEventListener('blur', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    // Park both elements off-screen until the first move.
    dot.style.transform = 'translate3d(-100px, -100px, 0) translate(-50%, -50%)';
    ring.style.transform = 'translate3d(-100px, -100px, 0) translate(-50%, -50%)';

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('blur', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(frame);
      clearTimeout(idleTimer);
    };
  }, [active]);

  if (!active) return null;

  /* Sizes/appearance as inline values — no utility-class precedence fights. */
  const dims = {
    default: { w: 36, h: 36 },
    link: { w: 56, h: 56 },
    label: { w: 88, h: 88 },
    text: { w: 56, h: 56 },
  }[state];

  const filled = state === 'label' || state === 'link';
  const size = press ? Math.round(dims.w * 0.55) : idle && state === 'default' ? 26 : dims.w;

  return (
    <div aria-hidden="true">
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[2147483000] flex items-center justify-center rounded-full"
        style={{
          width: size,
          height: size,
          visibility: visible ? 'visible' : 'hidden',
          background: filled ? 'var(--ink)' : 'transparent',
          border: filled ? '1px solid transparent' : '1px solid var(--hairline-2)',
          color: filled ? 'var(--paper)' : 'var(--ink)',
          transition: 'width 450ms cubic-bezier(.22,1,.36,1), height 450ms cubic-bezier(.22,1,.36,1), background-color 350ms ease, border-color 350ms ease, opacity 350ms ease',
          opacity: visible && (idle ? 0.55 : 1),
        }}
      >
        <span
          className="max-w-[4.6rem] px-1 text-center text-[0.6rem] font-medium uppercase leading-[1.25] tracking-[0.08em]"
          style={{ opacity: state === 'label' || label === '↗' ? 1 : 0, transition: 'opacity 200ms ease' }}
        >
          {label}
        </span>
      </div>

      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[2147483001] rounded-[1px] bg-fuchsia"
        style={{
          width: 7,
          height: 8,
          visibility: visible ? 'visible' : 'hidden',
          opacity: visible && state !== 'label' && !press ? 1 : 0,
          transition: 'opacity 200ms ease',
        }}
      />
    </div>
  );
}
