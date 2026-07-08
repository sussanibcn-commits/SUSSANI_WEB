/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { QUE_FEM_ITEMS } from "../data";
import { QueFemItem } from "../types";
import {
  Briefcase,
  ShoppingBag,
  Rocket,
  Code2,
  Cpu,
  Zap,
  Compass,
  Lightbulb,
  TrendingUp,
  Layers,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Package
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const getIcon = (name: string, className = "h-5 w-5") => {
  switch (name) {
    case "Briefcase":
      return <Briefcase className={className} />;
    case "ShoppingBag":
      return <ShoppingBag className={className} />;
    case "Package":
      return <Package className={className} />;
    case "Rocket":
      return <Rocket className={className} />;
    case "Code2":
      return <Code2 className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Zap":
      return <Zap className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "Lightbulb":
      return <Lightbulb className={className} />;
    case "TrendingUp":
      return <TrendingUp className={className} />;
    case "Layers":
      return <Layers className={className} />;
    default:
      return <Briefcase className={className} />;
  }
};

export default function QueFem() {
  const [selectedItem, setSelectedItem] = useState<QueFemItem>(QUE_FEM_ITEMS[0]);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(QUE_FEM_ITEMS[0].id);

  const toggleMobileExpand = (id: string) => {
    setExpandedMobileId(expandedMobileId === id ? null : id);
  };

  return (
    <section id="que-fem" className="py-24 md:py-32 bg-white dark:bg-[#050505] relative overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-[#3B82F6]/5 dark:bg-[#3B82F6]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-[#3B82F6] uppercase block">
            QUÈ FEM
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light tracking-tight text-zinc-950 dark:text-white leading-tight">
            Àrees de treball on creem valor real
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-gray-400 font-sans font-light leading-relaxed">
            No definim limitacions en os nostres serveis. Ens movem amb flexibilitat i profunditat tècnica al llarg de tot el cicle comercial, tecnològic i estratègic dels negocis a Internet.
          </p>
        </div>

        {/* Desktop Split-Interactive View (Visible on md+) */}
        <div className="hidden lg:grid grid-cols-12 gap-10 items-stretch">
          
          {/* Left Side: 10 Compact Cards Grid */}
          <div className="col-span-5 grid grid-cols-1 gap-3">
            {QUE_FEM_ITEMS.map((item) => {
              const isSelected = selectedItem.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`text-left w-full flex items-center space-x-4 p-4 rounded-xl border cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? "bg-zinc-950 text-white border-zinc-950 dark:bg-[#3B82F6] dark:text-white dark:border-transparent shadow-md scale-102"
                      : "bg-zinc-50 border-zinc-100 dark:bg-[#111111] dark:border-white/5 hover:bg-zinc-100 dark:hover:bg-zinc-900/40 text-zinc-800 dark:text-zinc-300 hover:dark:border-white/20"
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-lg border transition-colors ${
                      isSelected
                        ? "bg-zinc-900 text-[#3B82F6] dark:bg-black/25 dark:text-white border-transparent"
                        : "bg-white text-zinc-500 dark:bg-[#050505] dark:text-zinc-400 border-zinc-200 dark:border-white/5"
                    }`}
                  >
                    {getIcon(item.icon, "h-5 w-5")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-sm block truncate">
                        {item.title}
                      </span>
                      <span
                        className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                          isSelected
                            ? "bg-white/10 text-white dark:bg-white/20 dark:text-white"
                            : "bg-zinc-200 text-zinc-600 dark:bg-[#050505] dark:text-zinc-400 border dark:border-white/5"
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-0.5 truncate ${
                        isSelected ? "text-zinc-300 dark:text-white/80" : "text-zinc-400 dark:text-zinc-500"
                      }`}
                    >
                      {item.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Side: Detailed Dashboard Panel */}
          <div className="col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedItem.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="h-full bg-zinc-50 dark:bg-[#111111] border border-zinc-200/60 dark:border-white/5 rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-lg backdrop-blur-xs hover:dark:border-white/10 transition-all duration-300"
              >
                <div className="space-y-6">
                  {/* Badge & Meta */}
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-200/50 dark:border-white/5">
                    <span className="inline-flex items-center space-x-1.5 text-xs font-mono font-semibold tracking-wider text-[#3B82F6] uppercase">
                      {getIcon(selectedItem.icon, "h-4 w-4")}
                      <span>{selectedItem.tag}</span>
                    </span>
                    <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                      Sussani Service Spec // {selectedItem.id}
                    </span>
                  </div>

                  {/* Title & Long Desc */}
                  <div className="space-y-4">
                    <h3 className="text-3xl font-display font-light text-zinc-950 dark:text-white tracking-tight">
                      {selectedItem.title}
                    </h3>
                    <p className="text-base text-zinc-600 dark:text-gray-400 font-sans font-light leading-relaxed">
                      {selectedItem.longDesc}
                    </p>
                  </div>

                  {/* Checklist of Benefits */}
                  <div className="space-y-4 pt-4">
                    <h4 className="text-xs font-mono font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                      Què inclou el nostre enfocament:
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedItem.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start space-x-2.5">
                          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-sm text-zinc-700 dark:text-zinc-300 font-sans font-light">
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Visual/Action */}
                <div className="mt-8 pt-6 border-t border-zinc-200/50 dark:border-white/5 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>Som Sussani • Barcelona</span>
                  <a
                    href="#contacte"
                    className="inline-flex items-center space-x-1 text-[#3B82F6] font-bold hover:underline"
                  >
                    <span>Vull saber-ne més</span>
                    <ChevronDown className="h-3 w-3 -rotate-90" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Accordion View (Visible on < lg) */}
        <div className="lg:hidden space-y-3.5">
          {QUE_FEM_ITEMS.map((item) => {
            const isExpanded = expandedMobileId === item.id;
            return (
              <div
                key={item.id}
                className="bg-zinc-50 dark:bg-[#111111] border border-zinc-200/50 dark:border-white/5 rounded-xl overflow-hidden transition-all duration-300 hover:dark:border-white/10"
              >
                <button
                  onClick={() => toggleMobileExpand(item.id)}
                  className="w-full flex items-center justify-between p-4.5 text-left cursor-pointer"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="p-2 rounded-lg bg-white dark:bg-[#050505] text-[#3B82F6] border border-zinc-200/50 dark:border-white/5">
                      {getIcon(item.icon, "h-5 w-5")}
                    </div>
                    <div>
                      <span className="font-display font-bold text-sm text-zinc-900 dark:text-white block">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-zinc-500" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-zinc-500" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 pt-1 border-t border-zinc-200/40 dark:border-zinc-850 space-y-4">
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 font-sans leading-relaxed">
                          {item.longDesc}
                        </p>
                        <div className="space-y-2 pt-2">
                          <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest block mb-2">
                            AVANTATGES CLAU:
                          </span>
                          <div className="space-y-2">
                            {item.benefits.map((benefit, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span className="text-xs text-zinc-700 dark:text-zinc-300 font-sans font-medium">
                                  {benefit}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
