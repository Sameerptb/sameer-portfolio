'use client';

import SectionHeader from './SectionHeader';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<
    'idle' | 'success' | 'error' | 'loading'
  >('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch(
        'https://formsubmit.co/ajax/sameerhusainp@gmail.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
          }),
        },
      );

      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        throw new Error('Failed');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <section id="contact">
      <SectionHeader
        title="Contact"
        subtitle="Feel free to reach out for opportunities, collaborations, or questions."
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="grid gap-6 md:grid-cols-2"
      >
        {/* LEFT SIDE */}
        <div className="text-sm text-[--color-text]/80 dark:text-[--dark-color-text]/70 leading-relaxed">
          <p>
            I&apos;m open to frontend, mobile, MERN stack, or full-time remote
            opportunities.
          </p>

          <p className="mt-3">
            <b>Email:</b>{' '}
            <a href="mailto:sameerhusainp@gmail.com" className="text-brand">
              sameerhusainp@gmail.com
            </a>
          </p>

          <p>
            <b>Phone:</b>{' '}
            <a href="tel:+966539865969" className="text-brand">
              +966 539865969
            </a>
          </p>

          {/* STATUS MESSAGES */}
          {status === 'success' && (
            <p className="mt-4 text-green-600 dark:text-green-400 text-xs">
              ✅ Message sent successfully!
            </p>
          )}

          {status === 'error' && (
            <p className="mt-4 text-red-600 dark:text-red-400 text-xs">
              ❌ Something went wrong. Please try again.
            </p>
          )}
        </div>

        {/* RIGHT SIDE FORM */}
        <form
          onSubmit={handleSubmit}
          className="
            rounded-2xl p-6 border 
            border-gray-300 dark:border-gray-700 
            bg-[--color-bg] dark:bg-[--dark-color-bg] 
            shadow-sm space-y-4
          "
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* NAME */}
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="
                w-full rounded-xl px-4 py-2.5 text-sm
                border border-gray-300 dark:border-gray-700
                bg-gray-100 dark:bg-gray-800
                text-[--color-text] dark:text-[--dark-color-text]
                placeholder:text-gray-400 dark:placeholder:text-gray-500
                focus:outline-none focus:ring-2 focus:ring-brand/70
                transition
              "
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="
                w-full rounded-xl px-4 py-2.5 text-sm
                border border-gray-300 dark:border-gray-700
                bg-gray-100 dark:bg-gray-800
                text-[--color-text] dark:text-[--dark-color-text]
                placeholder:text-gray-400 dark:placeholder:text-gray-500
                focus:outline-none focus:ring-2 focus:ring-brand/70
                transition
              "
            />
          </div>

          {/* MESSAGE */}
          <textarea
            name="message"
            placeholder="Your Message"
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="
              w-full rounded-xl px-4 py-2.5 text-sm
              border border-gray-300 dark:border-gray-700
              bg-gray-100 dark:bg-gray-800
              text-[--color-text] dark:text-[--dark-color-text]
              placeholder:text-gray-400 dark:placeholder:text-gray-500
              focus:outline-none focus:ring-2 focus:ring-brand/70
              transition
              resize-none
            "
          />

          {/* BUTTON */}
          <button
            type="submit"
            className="
              w-full rounded-full py-2.5 text-sm font-medium 
              bg-brand text-white 
              hover:bg-brand/90 
              transition shadow-sm
            "
          >
            {status === 'loading' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </motion.div>
    </section>
  );
}
