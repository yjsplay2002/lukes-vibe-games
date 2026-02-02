import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 
                          flex items-center justify-center text-sm">
              🎮
            </div>
            <span className="font-semibold">Lucas&apos;s Vibe Games</span>
          </div>

          <nav className="flex flex-col md:flex-row items-center gap-6 md:gap-8 text-sm text-slate-400">
            <Link 
              href="/about" 
              className="hover:text-white transition-colors py-3 px-2 min-h-[44px] flex items-center justify-center md:min-h-0 md:py-0 md:px-0"
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className="hover:text-white transition-colors py-3 px-2 min-h-[44px] flex items-center justify-center md:min-h-0 md:py-0 md:px-0"
            >
              Contact
            </Link>
            <Link 
              href="/privacy" 
              className="hover:text-white transition-colors py-3 px-2 min-h-[44px] flex items-center justify-center md:min-h-0 md:py-0 md:px-0"
            >
              Privacy
            </Link>
          </nav>

          <p className="text-sm text-slate-500 text-center md:text-left">
            &copy; {new Date().getFullYear()} Lucas. Good vibes only ✨
          </p>
        </div>
      </div>
    </footer>
  );
}
