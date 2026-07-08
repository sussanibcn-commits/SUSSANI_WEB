/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Linkedin, Twitter, Instagram } from "lucide-react";

interface FooterProps {
  onOpenLegal: (type: "privacy" | "cookies" | "legal") => void;
  onScrollToSection: (selector: string) => void;
}

export default function Footer({ onOpenLegal, onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onScrollToSection(href);
  };

  return (
    <footer className="bg-[#050505] text-white border-t border-white/5 py-16 md:py-20 relative overflow-hidden">
      {/* Subtle bottom glowing nodes */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#3B82F6]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
        
        {/* Left column: Brand & Identity */}
        <div className="md:col-span-5 space-y-5">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, "#hero")}
            className="flex items-center space-x-2.5 group select-none cursor-pointer"
          >
            {/* Logo Emblem resembling the dot */}
            <div className="h-7 w-7 rounded-full bg-white flex items-center justify-center transition-transform duration-500 group-hover:rotate-180 shadow-sm">
              <div className="h-2.5 w-2.5 bg-[#050505] rounded-full" />
            </div>
            <div className="flex items-baseline font-display font-black text-2xl tracking-tighter lowercase text-white transition-colors duration-300">
              <span>sussani</span>
              <span className="text-[#3B82F6] font-black">.</span>
            </div>
          </a>
          <p className="text-sm text-zinc-400 max-w-sm font-sans font-light leading-relaxed">
            Plataforma i hub de referència per a negocis digitals, eCommerce i emprenedoria a Barcelona. Impulsem marques sòlides i desenvolupem tecnologia amb mentalitat de fundador.
          </p>
          <div className="flex items-center space-x-3 pt-2">
            <a
              href="https://linkedin.com"
              target="_blank"
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-xl border border-white/5 bg-[#111111]/60 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/10 hover:bg-[#111111] transition-all duration-350"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-xl border border-white/5 bg-[#111111]/60 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/10 hover:bg-[#111111] transition-all duration-350"
              aria-label="Twitter / X"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-xl border border-white/5 bg-[#111111]/60 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/10 hover:bg-[#111111] transition-all duration-350"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Middle column: Navigation Shortcuts */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">
            NAVEGACIÓ
          </h4>
          <ul className="space-y-2 text-sm text-zinc-400 font-sans font-light">
            <li>
              <a
                href="#qui-som"
                onClick={(e) => handleLinkClick(e, "#qui-som")}
                className="hover:text-white transition-colors"
              >
                Qui som
              </a>
            </li>
            <li>
              <a
                href="#que-fem"
                onClick={(e) => handleLinkClick(e, "#que-fem")}
                className="hover:text-white transition-colors"
              >
                Què fem
              </a>
            </li>
            <li>
              <a
                href="#filosofia"
                onClick={(e) => handleLinkClick(e, "#filosofia")}
                className="hover:text-white transition-colors"
              >
                Filosofia
              </a>
            </li>
            <li>
              <a
                href="#valors"
                onClick={(e) => handleLinkClick(e, "#valors")}
                className="hover:text-white transition-colors"
              >
                Valors compromesos
              </a>
            </li>
            <li>
              <a
                href="#contacte"
                onClick={(e) => handleLinkClick(e, "#contacte")}
                className="hover:text-white transition-colors"
              >
                Contacte
              </a>
            </li>
          </ul>
        </div>

        {/* Right column: Legal compliance & details */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500">
            CONFORMITAT LEGAL
          </h4>
          <ul className="space-y-2 text-sm text-zinc-400 font-sans font-light">
            <li>
              <button
                onClick={() => onOpenLegal("privacy")}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Política de privacitat
              </button>
            </li>
            <li>
              <button
                onClick={() => onOpenLegal("cookies")}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Política de cookies
              </button>
            </li>
            <li>
              <button
                onClick={() => onOpenLegal("legal")}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Avís legal i Condicions
              </button>
            </li>
          </ul>
        </div>

      </div>

      {/* Underbar footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-500 space-y-4 sm:space-y-0">
        <div>
          © {currentYear} Som Sussani S.L. Tots els drets reservats.
        </div>
        <div>
          Dissenyat i construït a Barcelona amb ♡
        </div>
      </div>
    </footer>
  );
}
