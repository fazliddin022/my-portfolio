export default function Footer() {
  return (
    <footer className="px-12 py-8 border-t border-gray-800 flex flex-col md:flex-row justify-between gap-4 font-(family-name:--font-jetbrains) text-xs text-gray-400 uppercase tracking-widest -mx-12">
      <div>© 2026 Fazliddin</div>
      <div className="flex gap-6">
        <a
          href="https://github.com/fazliddin022"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 no-underline hover:text-[#d4ff3c] transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/fazliddinxakimjonov"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 no-underline hover:text-[#d4ff3c] transition-colors"
        >
          LinkedIn
        </a>
        <a
          href="https://t.me/fazliddin2210"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 no-underline hover:text-[#d4ff3c] transition-colors"
        >
          Telegram
        </a>
      </div>
    </footer>
  );
}