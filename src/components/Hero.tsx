/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, ChevronRight, Play, Compass, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface HeroProps {
  onScrollToSection: (selector: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  const [activeNode, setActiveNode] = useState<string | null>("ecommerce");

  const nodes = [
    { id: "tech", label: "Tecnologia", x: "15%", y: "25%", color: "bg-indigo-500", desc: "Arquitectures SPA, Serverless i APIs segures d'alt rendiment" },
    { id: "ecommerce", label: "eCommerce & FBA", x: "75%", y: "30%", color: "bg-emerald-500", desc: "Canals de venda directes, optimització CRO i consultoria integral d'Amazon FBA" },
    { id: "ai", label: "Intel·ligència Artificial", x: "30%", y: "70%", color: "bg-purple-500", desc: "Integració de models LLM, automatitzacions intel·ligents i xatbots" },
    { id: "growth", label: "Creixement (Growth)", x: "80%", y: "65%", color: "bg-amber-500", desc: "Growth hacking, embuts d'adquisició i fidelització de clients" }
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20 md:pb-28 dot-pattern"
    >
      {/* Background radial gradient mesh */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#3B82F6]/10 dark:bg-[#3B82F6]/15 rounded-full blur-[100px] md:blur-[140px] animate-pulse duration-10000" />
        <div className="absolute top-1/3 right-1/4 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[90px] md:blur-[120px] animate-pulse duration-8000" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 md:space-y-8 text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-[#111111] border border-zinc-200/60 dark:border-white/5"
          >
            <span className="flex h-2 w-2 rounded-full bg-[#3B82F6] animate-ping" />
            <span className="text-xs font-semibold tracking-wide text-zinc-800 dark:text-zinc-400 uppercase font-mono">
              Barcelona • Hub de Negocis Digitals
            </span>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-light leading-[1.1] tracking-tighter text-zinc-950 dark:text-[#F5F5F5]">
              Impulsem idees. <br />
              <span className="text-zinc-400 dark:text-gray-500 italic font-light">Creem negocis.</span> <br />
              Generem impacte.
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-zinc-600 dark:text-gray-400 font-sans font-light max-w-2xl leading-relaxed"
          >
            Acompanyem persones, equips i empreses de referència en el món dels <strong>negocis digitals</strong>, l'<strong>eCommerce</strong> i l'<strong>emprenedoria</strong>. T'ajudem a créixer amb criteri, innovació contínua i solucions adaptades que aprofiten les grans oportunitats de l'ecosistema actual.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => onScrollToSection("#qui-som")}
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 font-medium text-white transition-all text-sm group cursor-pointer shadow-md"
            >
              Descobreix Sussani
              <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => onScrollToSection("#contacte")}
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white hover:bg-zinc-50 dark:bg-transparent dark:hover:bg-white/5 font-medium text-zinc-800 dark:text-white transition-all text-sm border border-zinc-200 dark:border-white/10 hover:dark:border-white/30 cursor-pointer shadow-xs"
            >
              Contacta
              <span className="ml-2 h-2 w-2 rounded-full bg-[#3B82F6] animate-pulse" />
            </button>
          </motion.div>
        </div>

        {/* Right Dashboard/Ecosystem Graphic */}
        <div className="lg:col-span-5 h-[400px] md:h-[480px] relative mt-8 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute inset-0 bg-white/40 dark:bg-[#111111] border border-zinc-200/60 dark:border-white/5 rounded-3xl p-6 shadow-xl backdrop-blur-md flex flex-col justify-between hover:dark:border-white/10 transition-all duration-300"
          >
            {/* Header style bar */}
            <div className="flex items-center justify-between border-b border-zinc-200/50 dark:border-white/5 pb-4">
              <div className="flex items-center space-x-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 ml-2">sussani_ecosystem_map.sh</span>
              </div>
              <Sparkles className="h-4 w-4 text-[#3B82F6] animate-pulse" />
            </div>

            {/* Interactive Canvas Grid */}
            <div className="flex-1 relative my-6 border border-dashed border-zinc-200 dark:border-white/5 rounded-xl overflow-hidden bg-zinc-50/50 dark:bg-[#050505]">
              {/* Lines linking nodes (dynamic glow) */}
              <svg className="absolute inset-0 h-full w-full pointer-events-none">
                <line x1="15%" y1="25%" x2="75%" y2="30%" className="stroke-zinc-200 dark:stroke-white/5 stroke-2" />
                <line x1="15%" y1="25%" x2="30%" y2="70%" className="stroke-zinc-200 dark:stroke-white/5 stroke-2" />
                <line x1="75%" y1="30%" x2="80%" y2="65%" className="stroke-zinc-200 dark:stroke-white/5 stroke-2" />
                <line x1="30%" y1="70%" x2="80%" y2="65%" className="stroke-zinc-200 dark:stroke-white/5 stroke-2" />
                
                {/* Active line glowing path */}
                {activeNode === "tech" && (
                  <>
                    <path d="M 0.15,0.25 L 0.75,0.3" pathLength="1" className="stroke-indigo-500 stroke-2 fill-none animate-dash" style={{ strokeDasharray: "0.2, 0.2" }} />
                    <line x1="15%" y1="25%" x2="30%" y2="70%" className="stroke-indigo-500 stroke-3 opacity-60" />
                  </>
                )}
                {activeNode === "ecommerce" && (
                  <>
                    <line x1="15%" y1="25%" x2="75%" y2="30%" className="stroke-[#3B82F6] stroke-3 opacity-60 animate-pulse" />
                    <line x1="75%" y1="30%" x2="80%" y2="65%" className="stroke-[#3B82F6] stroke-3 opacity-60" />
                  </>
                )}
                {activeNode === "ai" && (
                  <>
                    <line x1="15%" y1="25%" x2="30%" y2="70%" className="stroke-purple-500 stroke-3 opacity-60" />
                    <line x1="30%" y1="70%" x2="80%" y2="65%" className="stroke-purple-500 stroke-3 opacity-60 animate-pulse" />
                  </>
                )}
                {activeNode === "growth" && (
                  <>
                    <line x1="75%" y1="30%" x2="80%" y2="65%" className="stroke-amber-500 stroke-3 opacity-60" />
                    <line x1="30%" y1="70%" x2="80%" y2="65%" className="stroke-amber-500 stroke-3 opacity-60 animate-pulse" />
                  </>
                )}
              </svg>

              {/* Node Buttons */}
              {nodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => setActiveNode(node.id)}
                  style={{ left: node.x, top: node.y }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center space-x-1.5 px-3 py-1.5 rounded-full shadow-md text-xs font-semibold font-display border cursor-pointer transition-all duration-300 ${
                    activeNode === node.id
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-black border-zinc-950 dark:border-white scale-110"
                      : "bg-white text-zinc-700 dark:bg-[#111111] dark:text-zinc-300 border-zinc-200 dark:border-white/5 hover:dark:border-white/20 hover:scale-105"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${node.color}`} />
                  <span>{node.label}</span>
                </button>
              ))}
            </div>

            {/* Dynamic Card Display */}
            <div className="h-20 bg-zinc-50 dark:bg-[#050505] border border-zinc-200/50 dark:border-white/5 rounded-xl p-4 flex flex-col justify-center transition-all duration-300">
              {activeNode ? (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#3B82F6] mb-1 font-mono flex items-center justify-between">
                    <span>ÀREA SELECCIONADA</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </h4>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-snug">
                    {nodes.find((n) => n.id === activeNode)?.desc}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-zinc-400 dark:text-zinc-500 italic text-center">
                  Fes clic sobre qualsevol node per explorar els nostres pilars.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
