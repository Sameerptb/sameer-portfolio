export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 dark:border-gray-800 py-4 bg-[--color-bg] dark:bg-[--dark-color-bg] transition">
      <div className="text-center text-xs text-[--color-text]/60 dark:text-[--dark-color-text]/60">
        © {new Date().getFullYear()} Sameer Husain — Built with Next.js &
        Tailwind CSS
      </div>
    </footer>
  );
}
