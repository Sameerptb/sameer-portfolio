'use client';
import { useEffect } from 'react';

export default function TransitionInit() {
  useEffect(() => {
    // Wait for hydration before enabling transitions
    document.documentElement.classList.add('transition-ready');
  }, []);

  return null;
}
