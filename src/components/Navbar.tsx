'use client';

import Link from 'next/link';
import { useState } from 'react';
import useDarkMode from '@/hooks/useDarkMode';

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const { enabled, toggle } = useDarkMode();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-gray-200 dark:border-gray-800 bg-[--color-bg]/80 dark:bg-[--dark-color-bg]/80 backdrop-blur">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-sm font-semibold text-brand">
          Sameer Husain
        </Link>

        <ul className="hidden md:flex items-center gap-6 text-sm">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-brand transition">
                {item.label}
              </a>
            </li>
          ))}

          <button
            onClick={toggle}
            className="
              rounded-full px-3 py-1 text-xs border 
              border-gray-400 dark:border-gray-600
              hover:bg-gray-100 dark:hover:bg-gray-800
              transition
            "
          >
            {enabled ? '🌙 Dark' : '☀️ Light'}
          </button>

          <a
            href="#contact"
            className="rounded-full border border-brand text-brand px-4 py-1.5 text-xs transition hover:bg-brand hover:text-white"
          >
            Let’s talk
          </a>
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden border rounded px-2 py-1 text-xs"
        >
          Menu
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t p-3 bg-[--color-bg] dark:bg-[--dark-color-bg]">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block py-2"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <button
            onClick={toggle}
            className="mt-3 w-full rounded border px-3 py-2 text-xs"
          >
            {enabled ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      )}
    </header>
  );
}
