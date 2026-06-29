import Link from "next/link";
import { Zap, Github, Twitter, Linkedin } from "lucide-react";
import { navLinks } from "@/constants/nav";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0d0d14] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link
              href="#hero"
              className="flex items-center gap-2 font-display font-bold text-xl text-white mb-4"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center">
                <Zap size={16} className="text-white" fill="white" />
              </div>
              Pixel Studio
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              We craft beautiful digital experiences for forward-thinking businesses.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h3 className="text-white font-semibold mb-4 font-display">Navigation</h3>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-500 hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4 font-display">Connect</h3>
            <div className="flex gap-3">
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center
                             justify-center text-gray-500 hover:text-white hover:border-white/30
                             transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 text-center text-gray-600 text-sm">
          © {currentYear} Pixel Studio. Built with Next.js &amp; Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
