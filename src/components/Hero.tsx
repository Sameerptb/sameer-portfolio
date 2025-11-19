'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="pt-4">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        {/* LEFT SIDE TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[--color-text]/60 dark:text-[--dark-color-text]/60">
            FRONTEND & MOBILE ENGINEER
          </p>

          <h1 className="text-3xl sm:text-4xl font-semibold leading-tight text-[--color-text] dark:text-[--dark-color-text]">
            Hi, I&apos;m{' '}
            <span className="text-brand">Sameer Husain Pattambi</span>
            <br />I build modern web & mobile apps.
          </h1>

          <p className="max-w-xl text-sm text-[--color-text]/80 dark:text-[--dark-color-text]/70 leading-relaxed">
            I specialize in React, React Native, and modern
            JavaScript/TypeScript, building fast, responsive user interfaces and
            full features with API integrations. I also work with the MERN stack
            and Oracle APEX.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-full bg-brand px-5 py-2 text-xs font-medium text-white transition hover:bg-brand/90"
            >
              View Projects
            </a>

            <a
              href="/Sameer_Husain_React_Resume.pdf"
              target="_blank"
              className="
                rounded-full
                border border-[--color-text] dark:border-[--dark-color-text]
                px-5 py-2 text-xs font-medium
                text-[--color-text] dark:text-[--dark-color-text]
                hover:bg-[--color-text]/10 dark:hover:bg-[--dark-color-text]/20
                transition
              "
            >
              Download Resume
            </a>
          </div>

          {/* BADGES */}
          <div className="flex flex-wrap gap-2 pt-4 text-xs">
            {['React & React Native', 'MERN stack', 'Oracle APEX (plus)'].map(
              (tag) => (
                <span
                  key={tag}
                  className="
                    rounded-full px-3 py-1
                    skills-card 
                   border border-gray-200 dark:border-gray-800 
                    transition
                  "
                >
                  {tag}
                </span>
              ),
            )}
          </div>
        </motion.div>

        {/* RIGHT SIDE SNAPSHOT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div
            className="
              rounded-2xl p-6 shadow-sm
              border border-gray-200 dark:border-gray-800
              bg-[--color-bg] dark:bg-[--dark-color-bg]
              transition
            "
          >
            <p className="text-xs text-[--color-text]/60 dark:text-[--dark-color-text]/60 font-semibold mb-2">
              Snapshot
            </p>

            <ul className="space-y-2 text-sm text-[--color-text] dark:text-[--dark-color-text]">
              <li>
                <b>Location:</b> Riyadh, Saudi Arabia / Kerala, India
              </li>
              <li>
                <b>Experience:</b> 2+ years
              </li>
              <li>
                <b>Focus:</b> React, React Native, MERN
              </li>
              <li>
                <b>Current:</b> Frontend & Mobile Developer @ Tovmo
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
