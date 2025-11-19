'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

export default function About() {
  return (
    <section id="about">
      <SectionHeader
        title="About"
        subtitle="Frontend & Mobile Engineer focusing on React, React Native, and modern JavaScript."
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="grid gap-10 md:grid-cols-[2fr,1fr]"
      >
        <p className="text-sm text-[--color-text]/80 dark:text-[--dark-color-text]/70 leading-relaxed">
          I am a Frontend & Mobile Engineer with over two years of experience
          building real-world applications using React, React Native, and
          TypeScript. I focus on creating responsive, accessible, and
          maintainable interfaces with clean component architecture and smooth
          API integrations.
          <br />
          <br />
          In my current role at Tovmo, I work on both web and mobile apps and
          also build internal tools using Oracle APEX. My main interest,
          however, remains in React and React Native with increasing exposure to
          the MERN stack.
        </p>

        <ul className="space-y-2 text-sm">
          <li>📍 Based in Riyadh & Kerala</li>
          <li>💻 2+ years experience</li>
          <li>⚛️ React & React Native</li>
          <li>🟢 MERN Stack</li>
          <li>🧩 Oracle APEX (current role)</li>
        </ul>
      </motion.div>
    </section>
  );
}
