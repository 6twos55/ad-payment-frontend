import Link from "next/link";
import { FiCpu, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-900 bg-slate-950/60 py-12 px-6 mt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & About */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-500 text-white shadow-md shadow-violet-600/35">
                <FiCpu className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                AdPay
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Generate payment request links instantly for custom ad configurations, sponsored posts, and media campaigns. Connects directly to your payment gateway backend.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Resources</h3>
            <ul className="text-sm space-y-2.5">
              <li><Link href="/" className="text-slate-400 hover:text-white transition-colors">Generator</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-white transition-colors">Support & Docs</Link></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">API References</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Connect</h3>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800/50 transition-all shadow-sm">
                <FiGithub className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800/50 transition-all shadow-sm">
                <FiLinkedin className="h-4.5 w-4.5" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800/50 transition-all shadow-sm">
                <FiTwitter className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {currentYear} AdPay. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;