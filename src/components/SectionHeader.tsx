'use client';

import { motion } from 'framer-motion';

export default function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mb-6"
    >
      <h2 className="text-2xl font-semibold text-[--color-text] dark:text-[--dark-color-text]">
        <span className="text-brand">/</span> {title}
      </h2>

      {subtitle && (
        <p className="mt-1 text-sm text-[--color-text]/60 dark:text-[--dark-color-text]/60 max-w-xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
