'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/primitives/SectionHeader';
import { EASE, stagger, staggerItem } from '@/lib/motion';
import { fallbackBlogs, identity } from '@/lib/data';

const FEED = `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@jackpritomsoren`;

export default function WritingSection() {
  const [blogs, setBlogs] = useState(fallbackBlogs);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        const res = await fetch(FEED);
        if (!res.ok) throw new Error('feed failed');
        const data = await res.json();
        if (!alive || !data.items?.length) return;

        const items = data.items.slice(0, 3).map((item) => {
          let thumbnail = item.thumbnail;
          if (!thumbnail && item.description) {
            const match = item.description.match(/<img[^>]+src="([^">]+)"/);
            if (match?.[1]) thumbnail = match[1];
          }
          return {
            title: item.title,
            link: item.link,
            thumbnail: thumbnail || '/images/medium/default.svg',
          };
        });

        setBlogs(items);
      } catch {
        /* keep the fallback list */
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section id="writing" className="scroll-mt-24 py-rhythm">
      <div className="shell">
        <SectionHeader
          id="writing"
          title={['Notes on', 'building.']}
          lede="Long-form write-ups on architecture, JavaScript internals, and the decisions behind real systems."
        />

        <motion.ul
          className="mt-14 grid gap-px border border-hairline bg-hairline md:grid-cols-3"
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {blogs.map((blog) => (
            <motion.li key={blog.link} variants={staggerItem(0)} className="bg-paper">
              <a
                href={blog.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Read"
                className="group flex h-full flex-col transition-colors duration-500 hover:bg-surface"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
                  <Image
                    src={blog.thumbnail}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    unoptimized
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span className="section-label">Medium</span>
                  <h3 className="mt-3 flex-1 text-[0.9375rem] font-medium leading-snug text-ink">
                    {blog.title}
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] text-ink-3 transition-colors duration-300 group-hover:text-ink">
                    Read on Medium
                    <span aria-hidden="true" className="arrow arrow-out">
                      ↗
                    </span>
                  </span>
                </div>
              </a>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="section-label" aria-live="polite">
            {loading ? 'Syncing feed…' : `${blogs.length} most recent`}
          </p>
          <a
            href={`https://medium.com/@jackpritomsoren`}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="All posts"
            className="btn btn-ghost min-h-10 px-4 text-[0.8125rem]"
          >
            All posts by {identity.first}
            <span aria-hidden="true" className="arrow arrow-out">
              ↗
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
