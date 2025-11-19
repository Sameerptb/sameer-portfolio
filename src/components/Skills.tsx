'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const groups = [
  {
    title: 'Frontend',
    items: [
      'React.js',
      'React Native',
      'TypeScript',
      'JavaScript (ES6+)',
      'Redux / Context API',
      'Tailwind CSS',
      'Material UI',
    ],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'MongoDB (Basics)', 'REST APIs'],
  },
  {
    title: 'Tools',
    items: ['Git', 'Firebase', 'Expo', 'Postman', 'VS Code', 'Figma'],
  },
  {
    title: 'Additional',
    items: ['Oracle APEX', 'SQL', 'PL/SQL Basics'],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <SectionHeader
        title="Skills"
        subtitle="Technologies and tools I use to build modern applications."
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        {groups.map((g) => (
          <div
            key={g.title}
            className="
    skills-card 
    rounded-xl p-4 
    border border-gray-200 dark:border-gray-800 
    transition
  "
          >
            <h3 className="text-sm font-semibold mb-2 text-[--color-text] dark:text-[--dark-color-text]">
              {g.title}
            </h3>

            <ul className="space-y-1 text-sm text-[--color-text]/80 dark:text-[--dark-color-text]/80">
              {g.items.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
