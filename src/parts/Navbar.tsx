"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiCpu, FiExternalLink } from "react-icons/fi";

const Navbar = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full px-6 py-4 md:px-12">
      <nav className="mx-auto max-w-7xl rounded-2xl glass-panel px-6 py-4 flex items-center justify-between shadow-lg shadow-black/20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-tr from-violet-600 to-indigo-500 text-white shadow-md shadow-violet-600/35 transition-transform group-hover:scale-105">
            <FiCpu className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <span className="text-xl font-bold bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              AdPay
            </span>
            <span className="ml-1 text-xs font-semibold text-violet-400 uppercase tracking-widest block -mt-1">
              Portal
            </span>
          </div>
        </Link>

        {/* Navigation links */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors hover:text-white ${
              pathname === "/" ? "text-white font-semibold" : "text-slate-400"
            }`}
          >
            Generator
          </Link>
          <Link
            href="/contact"
            className={`text-sm font-medium transition-colors hover:text-white ${
              pathname === "/contact" ? "text-white font-semibold" : "text-slate-400"
            }`}
          >
            Support & Docs
          </Link>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded-full bg-slate-900/80 px-3 py-1.5 border border-slate-800 text-xs font-medium text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>API Online</span>
          </div>
          
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <span>Dev Portal</span>
            <FiExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;