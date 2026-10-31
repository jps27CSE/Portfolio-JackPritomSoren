'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/primitives/SectionHeader';
import { EASE, stagger, staggerItem } from '@/lib/motion';
import { courses } from '@/lib/data';

export default function TeachingSection() {
  return (
    <section id="teaching" className="scroll-mt-24 py-rhythm">
      <div className="shell">
        <SectionHeader
          id="teaching"
          title={['Teaching,', 'for free.']}
          lede={`${courses.length} full-length courses on system design, JavaScript internals, web security, AI engineering and Docker — all in Bangla, all free.`}
        />

        <motion.ul
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {courses.map((course, i) => (
            <motion.li key={course.id} variants={staggerItem(0)}>
              <a
                href={course.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Watch"
                className="group flex h-full flex-col border border-hairline bg-surface transition-colors duration-500 hover:border-ink"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
                  <Image
                    src={course.thumbnail}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                  />

                  <span className="absolute left-3 top-3 border border-hairline bg-paper/90 px-2 py-0.5 text-[0.6875rem] uppercase tracking-[0.1em] text-ink-2 backdrop-blur-sm">
                    {course.category}
                  </span>

                  <span className="absolute bottom-3 right-3 border border-ok/40 bg-paper/90 px-2 py-0.5 text-[0.6875rem] uppercase tracking-[0.1em] text-ok backdrop-blur-sm">
                    {course.price}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span className="section-label">{course.level}</span>
                  <h3 className="mt-3 font-display text-lg leading-snug tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-fuchsia">
                    {course.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.875rem] leading-relaxed text-ink-2">
                    {course.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 border-t border-hairline pt-4 text-[0.8125rem] text-ink-3 transition-colors duration-300 group-hover:text-ink">
                    Start course
                    <span aria-hidden="true" className="arrow arrow-out">
                      ↗
                    </span>
                  </span>
                </div>
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
