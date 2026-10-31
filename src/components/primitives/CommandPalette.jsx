'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE, EASE_IO } from '@/lib/motion';
import { commands } from '@/lib/data';

/* Group order — nav first, then content, then out. */
const GROUP_ORDER = ['Jump to', 'Work', 'Courses', 'Research', 'Elsewhere'];

const GROUP_ICON = {
  'Jump to': 'M4 6h16M4 12h16M4 18h10',
  Work: 'M4 5h6v6H4zM14 5h6v6h-6zM4 13h6v6H4zM14 13h6v6h-6z',
  Courses: 'M4 5.5h7a2 2 0 012 2V19a2 2 0 00-2-2H4zM20 5.5h-7a2 2 0 00-2 2V19a2 2 0 012-2h7z',
  Research: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h7M10 17h5',
  Elsewhere: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5',
};

/**
 * Folds a string down to bare alphanumerics.
 *
 * This is what lets "vscode" match "VS Code Extension" and "resume" match
 * "Download résumé" — both are things a visitor will actually type.
 */
function normalize(value) {
  return (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

/**
 * Scores a command against the query.
 *
 * Ranked rather than boolean so exact and prefix hits sit above a match
 * buried in the description — typing "mark" should surface MarkTap, not
 * whichever project merely mentions it in passing.
 */
function score(item, terms) {
  const label = normalize(item.label);
  const hint = normalize(item.hint);
  const body = normalize(item.search);
  const group = normalize(item.group);

  let total = 0;

  for (const term of terms) {
    if (label === term) return { ok: true, score: 1000 };
    if (label.startsWith(term)) total += 300;
    if (label.includes(term)) total += 200;
    if (group.includes(term)) total += 40;
    if (hint.includes(term)) total += 30;
    if (body.includes(term)) total += 15;

    // Every term must land somewhere, otherwise the query is too broad.
    if (
      !label.includes(term) &&
      !hint.includes(term) &&
      !group.includes(term) &&
      !body.includes(term)
    ) {
      return { ok: false, score: 0 };
    }
  }

  // Shorter labels are more likely to be what was typed.
  return { ok: true, score: total + Math.max(0, 40 - label.length) };
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const inputRef = useRef(null);
  const listRef = useRef(null);
  const panelRef = useRef(null);
  const restoreFocus = useRef(null);

  /* ---- Open globally on ⌘K / Ctrl+K ---- */
  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }
      // "/" is a familiar shortcut, but not while typing.
      if (
        e.key === '/' &&
        !open &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  /* ---- Lifecycle: lock scroll, move focus, trap it, restore on close ---- */
  useEffect(() => {
    if (!open) return;

    restoreFocus.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setQuery('');
    setActive(0);

    const focusTimer = setTimeout(() => inputRef.current?.focus(), 30);

    function onKey(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;

      const focusables = panelRef.current.querySelectorAll(
        'input, button:not([disabled]), a[href]'
      );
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

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      restoreFocus.current?.focus?.();
    };
  }, [open]);

  /* ---- Results ---- */
  const results = useMemo(() => {
    const terms = normalize(query).split(' ').filter(Boolean);
    if (!terms.length) return commands;

    return commands
      .map((item) => ({ item, ...score(item, terms) }))
      .filter((r) => r.ok)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.item);
  }, [query]);

  /* Keep the highlighted row in range. */
  useEffect(() => {
    setActive((i) => Math.min(i, Math.max(0, results.length - 1)));
  }, [results.length]);

  /* Keep the highlighted row scrolled into view. */
  useEffect(() => {
    const node = listRef.current?.querySelector(`[data-index="${active}"]`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  /* Group the flat list for rendering. */
  const grouped = useMemo(() => {
    const map = new Map();
    results.forEach((item, i) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push({ ...item, index: i });
    });
    return GROUP_ORDER.filter((g) => map.has(g)).map((g) => [g, map.get(g)]);
  }, [results]);

  const run = useCallback((cmd) => {
    setOpen(false);
    if (cmd.href.startsWith('#')) {
      document.getElementById(cmd.href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.open(cmd.href, '_blank', 'noopener,noreferrer');
    }
  }, []);

  function onKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[active]) run(results[active]);
    }
  }

  return (
    <>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-cursor="Search"
        aria-keyshortcuts="Meta+K Control+K"
        className="group hidden min-h-9 items-center gap-2.5 border border-hairline px-3 text-[0.8125rem] text-ink-3 transition-colors duration-300 hover:border-ink hover:text-ink sm:flex"
      >
        <svg
          aria-hidden="true"
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <span>Search</span>
        <kbd className="mono ml-1 border border-hairline px-1.5 py-0.5 text-[0.625rem] text-ink-3">
          ⌘K
        </kbd>
      </button>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[110] flex items-start justify-center p-4 sm:p-[12vh]"
          >
            <div
              className="absolute inset-0 bg-ink/35 backdrop-blur-[3px]"
              onClick={() => setOpen(false)}
            />

            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Search the site"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.985 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="relative flex max-h-[70vh] w-full max-w-2xl flex-col overflow-hidden border border-hairline-2 bg-paper shadow-[0_50px_100px_-40px_rgba(18,16,14,0.6)]"
            >
              {/* Query */}
              <div className="flex shrink-0 items-center gap-3 border-b border-hairline px-4">
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="shrink-0 text-ink-3"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>

                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onKeyDown}
                  placeholder="Search projects, courses, sections…"
                  aria-label="Search"
                  aria-autocomplete="list"
                  aria-controls="command-results"
                  autoComplete="off"
                  spellCheck="false"
                  className="min-h-14 w-full bg-transparent text-[0.9375rem] text-ink placeholder:text-ink-3 focus:outline-none"
                />

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close search"
                  className="-mr-2 flex h-9 w-9 shrink-0 items-center justify-center text-ink-3 transition-colors hover:text-ink"
                >
                  <kbd className="mono border border-hairline px-1.5 py-0.5 text-[0.625rem]">
                    esc
                  </kbd>
                </button>
              </div>

              {/* Results */}
              <div ref={listRef} id="command-results" role="listbox" className="min-h-0 flex-1 overflow-y-auto">
                {results.length === 0 ? (
                  <p className="px-4 py-12 text-center text-sm text-ink-3">
                    No matches for <span className="text-ink">&ldquo;{query}&rdquo;</span>
                  </p>
                ) : (
                  grouped.map(([group, items]) => (
                    <div key={group} className="py-1.5">
                      <p className="section-label px-4 pb-1 pt-2">{group}</p>
                      <ul>
                        {items.map(({ index, ...cmd }) => (
                          <li key={cmd.id}>
                            <button
                              type="button"
                              data-index={index}
                              role="option"
                              aria-selected={index === active}
                              onMouseMove={() => setActive(index)}
                              onClick={() => run(cmd)}
                              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors duration-100 ${
                                index === active ? 'bg-ink text-paper' : 'text-ink'
                              }`}
                            >
                              <svg
                                aria-hidden="true"
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className={`shrink-0 ${
                                  index === active ? 'text-paper/60' : 'text-ink-3'
                                }`}
                              >
                                <path d={GROUP_ICON[group]} />
                              </svg>

                              <span className="min-w-0 flex-1 truncate text-sm font-medium">
                                {cmd.label}
                              </span>

                              <span
                                className={`section-label hidden shrink-0 sm:block ${
                                  index === active ? 'text-paper/55' : 'text-ink-3'
                                }`}
                              >
                                {cmd.hint}
                              </span>

                              <span
                                aria-hidden="true"
                                className={`arrow arrow-nudge shrink-0 text-sm ${
                                  index === active ? 'opacity-100' : 'opacity-0'
                                }`}
                              >
                                ↵
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-hairline px-4 py-2.5">
                <span className="section-label">
                  {results.length} of {commands.length}
                </span>
                <span className="section-label hidden items-center gap-3 sm:flex">
                  <span className="flex items-center gap-1.5">
                    <kbd className="mono border border-hairline px-1 py-0.5 text-[0.625rem]">↑↓</kbd>
                    navigate
                  </span>
                  <span className="flex items-center gap-1.5">
                    <kbd className="mono border border-hairline px-1 py-0.5 text-[0.625rem]">↵</kbd>
                    open
                  </span>
                  <span className="flex items-center gap-1.5">
                    <kbd className="mono border border-hairline px-1 py-0.5 text-[0.625rem]">esc</kbd>
                    close
                  </span>
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
