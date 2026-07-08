/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FILOSOFIA_ITEMS } from "../data";
import { RefreshCw, ShieldCheck, Heart, Calendar, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const getIcon = (name: string, className = "h-5 w-5") => {
  switch (name) {
    case "RefreshCw":
      return <RefreshCw className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "Heart":
      return <Heart className={className} />;
    case "Calendar":
      return <Calendar className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};

export default function LaNostraFilosofia() {
  return (
    <section id="filosofia" className="py-24 md:py-32 bg-zinc-50 dark:bg-[#050505] border-y border-zinc-100 dark:border-white/5 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/4 w-[600px] h-[300px] bg-[#3B82F6]/5 dark:bg-[#3B82F6]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-20 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-[#3B82F6] uppercase block">
            LA NOSTRA FILOSOFIA
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light tracking-tight text-zinc-950 dark:text-white leading-tight">
            Idees clares per liderar el futur dels negocis digitals
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-gray-400 font-sans font-light leading-relaxed max-w-2xl">
            El món canvia a un ritme exponencial. No serveix de res replicar receptes d'ahir. Ens guiem per un conjunt de principis estratègics que asseguren la resiliència i el rendiment constant.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-zinc-200 dark:bg-white/5 -translate-x-1/2 hidden md:block" />
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-zinc-200 dark:bg-white/5 md:hidden" />

          {/* Timeline Nodes */}
          <div className="space-y-12 md:space-y-16">
            {FILOSOFIA_ITEMS.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                   key={item.id}
                   className={`relative flex flex-col md:flex-row items-stretch md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline bullet */}
                  <div className="absolute left-5 md:left-1/2 top-1 md:top-1/2 -translate-y-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                    <div className="h-4 w-4 rounded-full bg-white dark:bg-zinc-950 border-3 border-[#3B82F6] shadow-sm group-hover:scale-125 transition-transform" />
                  </div>

                  {/* Empty space for grid on desktop */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? "md:pr-12 text-left md:text-right" : "md:pl-12 text-left"}`}>
                    <div className="inline-flex flex-col space-y-3 p-6 sm:p-8 bg-white dark:bg-[#111111] border border-zinc-200/60 dark:border-white/5 rounded-2xl shadow-sm hover:shadow-md hover:border-zinc-300 dark:hover:border-white/10 transition-all duration-300 relative group overflow-hidden">
                      {/* Accent glow on hover */}
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-[#3B82F6] opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      {/* Icon */}
                      <div className={`inline-flex items-center justify-center h-10 w-10 rounded-lg bg-zinc-50 dark:bg-[#050505] border border-zinc-200/40 dark:border-white/5 text-[#3B82F6] ${isEven ? "md:self-end" : "self-start"}`}>
                        {getIcon(item.icon, "h-5 w-5")}
                      </div>

                      {/* Highlight label */}
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#3B82F6]">
                        {item.highlight}
                      </span>

                      {/* Title & Desc */}
                      <h3 className="text-lg font-display font-bold text-zinc-950 dark:text-zinc-100">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-gray-400 font-sans leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
