'use client';

import SectionHeader from './SectionHeader';
import { motion } from 'framer-motion';
import { projects } from '@/data/projects';

export default function Projects() {
  return (
    <section id="projects">
      <SectionHeader
        title="Projects"
        subtitle="Highlighted work across web and mobile platforms."
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="grid gap-4 md:grid-cols-2"
      >
        {projects.map((p) => (
          <div
            key={p.title}
            className="
              rounded-xl p-5 border
              border-gray-200 dark:border-gray-800
              bg-[--color-bg] dark:bg-[--dark-color-bg]
              transition hover:shadow
            "
          >
            <h3 className="font-semibold text-[--color-text] dark:text-[--dark-color-text]">
              {p.title}
            </h3>

            <p className="text-xs text-gray-500">{p.stack.join(' • ')}</p>

            <p className="mt-2 text-sm text-[--color-text]/80 dark:text-[--dark-color-text]/70">
              {p.description}
            </p>

            <div className="mt-3">
              <a
                href={p.github}
                target="_blank"
                className="text-brand text-xs hover:underline"
              >
                GitHub →
              </a>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
