import type { Metadata } from 'next';
import './globals.css';
import TransitionInit from './transition-init';

export const metadata: Metadata = {
  title: 'Sameer Husain | Frontend & Mobile Engineer',
  description: 'Portfolio of Sameer Husain Pattambi',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[--color-bg] text-[--color-text] dark:bg-[--dark-color-bg] dark:text-[--dark-color-text]">
        <TransitionInit />
        {children}
      </body>
    </html>
  );
}
