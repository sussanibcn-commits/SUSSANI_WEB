/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import QuiSom from "./components/QuiSom";
import QueFem from "./components/QueFem";
import LaNostraFilosofia from "./components/LaNostraFilosofia";
import PerQueSussani from "./components/PerQueSussani";
import Contacte from "./components/Contacte";
import Footer from "./components/Footer";
import LegalModal from "./components/LegalModal";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    // Check if user previously saved a theme preference, default to true (Elegant Dark)
    const savedTheme = localStorage.getItem("sussani-theme");
    return savedTheme !== "light";
  });

  const [legalModalOpen, setLegalModalOpen] = useState<boolean>(false);
  const [legalModalType, setLegalModalType] = useState<"privacy" | "cookies" | "legal" | null>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("sussani-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("sussani-theme", "light");
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark(!isDark);
  };

  const handleOpenLegal = (type: "privacy" | "cookies" | "legal") => {
    setLegalModalType(type);
    setLegalModalOpen(true);
  };

  const handleScrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className={`min-h-screen bg-white text-zinc-950 dark:bg-[#050505] dark:text-[#F5F5F5] transition-colors duration-300 font-sans antialiased overflow-x-hidden ${isDark ? 'dark' : ''}`}>
      {/* Header Navigation */}
      <Header isDark={isDark} onToggleTheme={handleToggleTheme} />

      {/* Hero Section */}
      <Hero onScrollToSection={handleScrollToSection} />

      {/* Qui som (About Us) */}
      <QuiSom />

      {/* Què fem (What we do - 10 Core areas) */}
      <QueFem />

      {/* La nostra filosofia */}
      <LaNostraFilosofia />

      {/* Per què Som Sussani */}
      <PerQueSussani />

      {/* Dynamic Mid-Page CTA Block */}
      <section className="py-20 md:py-24 bg-white dark:bg-[#050505] relative overflow-hidden">
        {/* Background glowing rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="h-[400px] w-[400px] rounded-full border border-zinc-200/40 dark:border-white/5 animate-pulse" />
          <div className="h-[600px] w-[600px] rounded-full border border-zinc-200/30 dark:border-white/5 absolute animate-pulse duration-5000" />
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <div className="bg-zinc-950 text-white dark:bg-[#111111] border border-zinc-900 dark:border-white/5 rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden group hover:dark:border-white/20 transition-all duration-300">
            
            {/* Top right ambient light glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/15 rounded-full blur-[80px] pointer-events-none transition-opacity group-hover:opacity-100" />
            
            <div className="max-w-2xl mx-auto space-y-6 md:space-y-8 relative z-10">
              <span className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono font-bold uppercase tracking-widest text-accent dark:text-accent-dark">
                <Sparkles className="h-3.5 w-3.5" />
                <span>COMENCEM EL VIATGE</span>
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light leading-[1.1] tracking-tighter text-white">
                El futur dels negocis és digital. <br/>
                <span className="text-gray-400 italic">Estàs preparat per formar-ne part?</span>
              </h2>

              <p className="text-zinc-400 dark:text-gray-400 text-sm sm:text-base font-light leading-relaxed">
                No deixis que els canvis tecnològics et defineixin. Pren la iniciativa amb un soci expert que acompanya, dissenya i construeix solucions de primer nivell. Establirem els fonaments del teu eCommerce, negocis digitals o automatització.
              </p>

              <div className="pt-4 flex justify-center">
                <button
                  onClick={() => handleScrollToSection("#contacte")}
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-black hover:bg-gray-200 font-medium text-sm transition-all shadow-md group/btn cursor-pointer"
                >
                  Comencem
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contacte (Contact and Form) */}
      <Contacte />

      {/* Footer Navigation */}
      <Footer onOpenLegal={handleOpenLegal} onScrollToSection={handleScrollToSection} />

      {/* Legal Drawer Modal Overlay */}
      <LegalModal
        isOpen={legalModalOpen}
        type={legalModalType}
        onClose={() => {
          setLegalModalOpen(false);
          setLegalModalType(null);
        }}
      />
    </div>
  );
}
