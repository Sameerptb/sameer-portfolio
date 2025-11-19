'use client';

import SectionHeader from './SectionHeader';
import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section id="experience">
      <SectionHeader
        title="Experience"
        subtitle="Professional work experience across web and mobile."
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="space-y-6"
      >
        {/* Tovmo */}
        <div className="rounded-xl p-6 border border-gray-200 dark:border-gray-800 bg-[--color-bg] dark:bg-[--dark-color-bg] transition">
          <h3 className="font-semibold text-[--color-text] dark:text-[--dark-color-text]">
            Frontend & Mobile Developer — Tovmo
          </h3>
          <p className="text-xs text-gray-500">Mar 2024 – Present</p>

          <ul className="mt-3 space-y-2 text-sm text-[--color-text]/80 dark:text-[--dark-color-text]/70">
            <li>
              • Developed and optimized React & React Native applications.
            </li>
            <li>• Integrated REST APIs with authentication.</li>
            <li>• Improved UI performance and reduced load times.</li>
            <li>• Built Oracle APEX Forms, IGs, and Dynamic Actions.</li>
          </ul>
        </div>

        {/* Alpha Tech */}
        <div className="rounded-xl p-6 border border-gray-200 dark:border-gray-800 bg-[--color-bg] dark:bg-[--dark-color-bg] transition">
          <h3 className="font-semibold text-[--color-text] dark:text-[--dark-color-text]">
            Frontend Engineer — Alpha Tech
          </h3>
          <p className="text-xs text-gray-500">Apr 2022 – Feb 2024</p>

          <ul className="mt-3 space-y-2 text-sm text-[--color-text]/80 dark:text-[--dark-color-text]/70">
            <li>• Built reusable React components for production systems.</li>
            <li>• Worked on React Native prototypes.</li>
            <li>• Implemented API integrations and debugging.</li>
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
