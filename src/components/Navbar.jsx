'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE, EASE_IO, SPRING } from '@/lib/motion';
import { identity, navLinks, sectionIndex, sections } from '@/lib/data';
import CommandPalette from '@/components/primitives/CommandPalette';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [open, setOpen] = useState(false);
  const drawerRef = useRef(null);
  const toggleRef = useRef(null);

  /* ---- scrolled state + scrollspy ---- */
  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);

      const probe = 88;
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= probe) current = s.id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  /* ---- drawer: lock scroll, trap focus, close on Escape ---- */
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKey(e) {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;

      const focusables = drawerRef.current.querySelectorAll('a[href], button:not([disabled])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKey);
    requestAnimationFrame(() => drawerRef.current?.querySelector('a[href]')?.focus());

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const meta = sectionIndex(activeId);

  function go(href) {
    setOpen(false);
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? 'border-b border-hairline bg-paper/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav aria-label="Primary" className="shell flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
          {/* Wordmark + live section readout */}
          <div className="flex min-w-0 items-center gap-3 md:gap-5">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-display text-lg font-semibold tracking-[-0.02em] text-ink md:text-xl"
              aria-label={`${identity.first} ${identity.last} — back to top`}
            >
              {identity.first} {identity.last}
              <span className="text-fuchsia">.</span>
            </a>

            {meta && (
              <span
                aria-hidden="true"
                className="hidden items-center gap-2.5 overflow-hidden text-ink-3 md:flex"
              >
                <span className="h-3.5 w-px bg-hairline-2" />
                <span className="section-label flex items-center gap-1.5">
                  <span className="text-ink">§ {meta.current}</span>
                  <span className="opacity-40">/</span>
                  <span>{meta.total}</span>
                </span>
                <span className="h-3.5 w-px bg-hairline-2" />
                <span className="relative block h-4 min-w-[7.5rem] overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={meta.label}
                      initial={{ y: '110%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '-110%' }}
                      transition={{ duration: 0.42, ease: EASE }}
                      className="section-label absolute inset-0 flex items-center"
                    >
                      {meta.label}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            )}
          </div>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(`#${link.id}`);
                    }}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative block px-3 py-2 text-[0.8125rem] transition-colors duration-300 ${
                      isActive ? 'text-ink' : 'text-ink-3 hover:text-ink'
                    }`}
                  >
                    {link.title}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-px h-px bg-ink"
                        transition={SPRING}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <CommandPalette />

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                go('#contact');
              }}
              className="btn btn-accent btn-wipe hidden min-h-9 px-4 text-[0.8125rem] md:inline-flex"
              data-cursor="Let's talk"
            >
              Start a project
            </a>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="group -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
            >
              <span className="flex w-7 flex-col items-end gap-[6px]" aria-hidden="true">
                <span
                  className={`h-px w-7 bg-current transition-all duration-300 ${
                    open ? 'translate-y-[3.5px] rotate-45' : 'group-hover:w-5'
                  }`}
                />
                <span
                  className={`h-px w-5 bg-current transition-all duration-300 ${
                    open ? '-translate-y-[3.5px] -rotate-45' : 'group-hover:w-7'
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_IO }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-ink/25 backdrop-blur-sm md:hidden"
            />

            <motion.div
              id="site-menu"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.55, ease: EASE_IO }}
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(22rem,88vw)] flex-col justify-between border-l border-hairline bg-paper md:hidden"
            >
              <nav className="flex flex-col px-gutter pt-24">
                {sections
                  .filter((s) => s.nav)
                  .map((s, i) => (
                    <motion.a
                      key={s.id}
                      href={`#${s.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(`#${s.id}`);
                      }}
                      aria-current={activeId === s.id ? 'true' : undefined}
                      initial={{ opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.055 }}
                      className="group flex items-baseline gap-4 border-b border-hairline py-4"
                    >
                      <span className="section-label w-7 shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-display text-2xl tracking-[-0.03em] transition-colors ${
                          activeId === s.id ? 'text-fuchsia' : 'text-ink'
                        }`}
                      >
                        {s.nav}
                      </span>
                    </motion.a>
                  ))}
              </nav>

              <div className="px-gutter pb-10">
                <p className="section-label mb-3">Status</p>
                <p className="flex items-center gap-2 text-sm text-ink-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-ok opacity-60 animate-ping-soft" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
                  </span>
                  {identity.availability}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
