'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/primitives/SectionHeader';
import { EASE, stagger, staggerItem } from '@/lib/motion';
import { newsletter } from '@/lib/data';

export default function NewsletterSection() {
  return (
    <section id="newsletter" className="scroll-mt-24 py-rhythm">
      <div className="shell">
        <div className="grid gap-12 border border-hairline bg-surface p-6 md:grid-cols-12 md:gap-10 md:p-10 lg:p-14">
          {/* Preview */}
          <motion.figure
            className="md:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10"
                style={{
                  backgroundImage:
                    'radial-gradient(60% 60% at 50% 50%, rgba(109,40,217,0.18), transparent 70%)',
                }}
              />
              <Image
                src={newsletter.image}
                alt={`${newsletter.title} newsletter`}
                width={700}
                height={480}
                className="w-full border border-hairline object-cover"
              />
            </div>
          </motion.figure>

          {/* Copy */}
          <div className="flex flex-col justify-center md:col-span-7 md:pl-6">
            <p className="section-label">Newsletter</p>

            <h2 className="mt-4 display-md">
              Inside the Stack
              <br />
              with Jack.
            </h2>

            <p className="mt-6 max-w-prose text-[0.9375rem] leading-relaxed text-ink-2">
              {newsletter.description}
            </p>

            <motion.ul
              className="mt-8 border-t border-hairline"
              variants={stagger(0.06)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              {newsletter.includes.map((item) => (
                <motion.li
                  key={item}
                  variants={staggerItem(0)}
                  className="flex gap-4 border-b border-hairline py-3 text-[0.9375rem] text-ink-2"
                >
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-fuchsia" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href={newsletter.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Subscribe"
                className="btn btn-accent btn-wipe"
              >
                Subscribe on LinkedIn
                <span aria-hidden="true" className="arrow arrow-out">
                  ↗
                </span>
              </a>

              <span className="flex items-baseline gap-2">
                <span className="duotone font-display text-[length:2.25rem] leading-none tracking-[-0.04em]">
                  {newsletter.subscribers.toLocaleString('en-US')}+
                </span>
                <span className="section-label">Active subscribers</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
