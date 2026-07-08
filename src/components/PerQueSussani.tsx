/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VALORS_ITEMS } from "../data";
import { Eye, Sparkles, Sliders, HeartHandshake, Target, Award } from "lucide-react";
import { motion } from "motion/react";

const getIcon = (name: string, className = "h-6 w-6") => {
  switch (name) {
    case "Eye":
      return <Eye className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Sliders":
      return <Sliders className={className} />;
    case "HeartHandshake":
      return <HeartHandshake className={className} />;
    case "Target":
      return <Target className={className} />;
    case "Award":
      return <Award className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};

export default function PerQueSussani() {
  return (
    <section id="valors" className="py-24 md:py-32 bg-white dark:bg-[#050505] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#3B82F6]/5 dark:bg-[#3B82F6]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-[#3B82F6] uppercase block">
            VALORS COMPROMESOS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light tracking-tight text-zinc-950 dark:text-white leading-tight">
            Per què triar Sussani com a soci digital?
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-gray-400 font-sans font-light leading-relaxed">
            Ens involucrem més enllà del codi i les estratègies comercials. Treballem alineats sota principis de màxima professionalitat, agilitat i creació de valor mesurable.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: Visió de futur (Span 2 on md) */}
          <div className="md:col-span-2 lg:col-span-2 bg-zinc-50 dark:bg-[#111111] border border-zinc-200/60 dark:border-white/5 rounded-3xl p-8 hover:shadow-md hover:border-zinc-300 dark:hover:border-white/10 transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white dark:bg-[#050505] border border-zinc-200/40 dark:border-white/5 text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white dark:group-hover:bg-[#3B82F6] dark:group-hover:text-black transition-all duration-300 shadow-sm">
                {getIcon("Eye")}
              </div>
              <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white">
                Visió de futur anticipada
              </h3>
              <p className="text-sm text-zinc-600 dark:text-gray-400 font-sans leading-relaxed max-w-xl font-light">
                El mercat d'Internet és ràpid i exigent. Analitzem de manera proactiva les macrotendències de consum digital, eCommerce i integració tecnològica per preparar els models de negoci dels nostres clients abans que la competència reaccioni. No reaccionem al futur, el preveiem.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-200/40 dark:border-white/5 flex items-center justify-between text-xs font-mono text-zinc-400">
              <span>Orientació Proactiva</span>
              <span className="text-[#3B82F6] font-bold">Futur Sòlid</span>
            </div>
          </div>

          {/* Card 2: Innovació constant */}
          <div className="bg-zinc-50 dark:bg-[#111111] border border-zinc-200/60 dark:border-white/5 rounded-3xl p-8 hover:shadow-md hover:border-zinc-300 dark:hover:border-white/10 transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white dark:bg-[#050505] border border-zinc-200/40 dark:border-white/5 text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white dark:group-hover:bg-[#3B82F6] dark:group-hover:text-black transition-all duration-300 shadow-sm">
                {getIcon("Sparkles")}
              </div>
              <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white">
                Innovació constant
              </h3>
              <p className="text-sm text-zinc-600 dark:text-gray-400 font-sans leading-relaxed font-light">
                Rebutgem totalment les plantilles i solucions genèriques de baixa qualitat. Cada línia de codi i cada full de ruta és un disseny ad hoc concebut per maximitzar l'avantguarda tecnològica.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-200/40 dark:border-white/5 text-xs font-mono text-zinc-400">
              <span>R&D Constant</span>
            </div>
          </div>

          {/* Card 3: Solucions adaptades */}
          <div className="bg-zinc-50 dark:bg-[#111111] border border-zinc-200/60 dark:border-white/5 rounded-3xl p-8 hover:shadow-md hover:border-zinc-300 dark:hover:border-white/10 transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white dark:bg-[#050505] border border-zinc-200/40 dark:border-white/5 text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white dark:group-hover:bg-[#3B82F6] dark:group-hover:text-black transition-all duration-300 shadow-sm">
                {getIcon("Sliders")}
              </div>
              <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white">
                Solucions adaptades
              </h3>
              <p className="text-sm text-zinc-600 dark:text-gray-400 font-sans leading-relaxed font-light">
                Escoltem i comprenem l'essència única del teu model comercial. Adaptem l'arquitectura i l'estructura operativa per garantir un acoblament fluid amb els teus canals habituals.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-200/40 dark:border-white/5 text-xs font-mono text-zinc-400">
              <span>Custom-built</span>
            </div>
          </div>

          {/* Card 4: Compromís */}
          <div className="bg-zinc-50 dark:bg-[#111111] border border-zinc-200/60 dark:border-white/5 rounded-3xl p-8 hover:shadow-md hover:border-zinc-300 dark:hover:border-white/10 transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white dark:bg-[#050505] border border-zinc-200/40 dark:border-white/5 text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white dark:group-hover:bg-[#3B82F6] dark:group-hover:text-black transition-all duration-300 shadow-sm">
                {getIcon("HeartHandshake")}
              </div>
              <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white">
                Compromís absolut
              </h3>
              <p className="text-sm text-zinc-600 dark:text-gray-400 font-sans leading-relaxed font-light">
                Ens definim com a veritables socis digitals. La teva tranquil·litat i seguretat operativa són les nostres prioritats absolutes, acompanyant-te de forma continuada en cada fita.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-200/40 dark:border-white/5 text-xs font-mono text-zinc-400">
              <span>Socio de Confianza</span>
            </div>
          </div>

          {/* Card 5: Mentalitat emprenedora */}
          <div className="bg-zinc-50 dark:bg-[#111111] border border-zinc-200/60 dark:border-white/5 rounded-3xl p-8 hover:shadow-md hover:border-zinc-300 dark:hover:border-white/10 transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white dark:bg-[#050505] border border-zinc-200/40 dark:border-white/5 text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white dark:group-hover:bg-[#3B82F6] dark:group-hover:text-black transition-all duration-300 shadow-sm">
                {getIcon("Target")}
              </div>
              <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white">
                Mentalitat emprenedora
              </h3>
              <p className="text-sm text-zinc-600 dark:text-gray-400 font-sans leading-relaxed font-light">
                Pensem amb l'audàcia d'un fundador. Coneixem perfectament com gestionar recursos de forma eficient per validar ipso facto hipòtesis de mercat complexes sense riscos estèrils.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-200/40 dark:border-white/5 text-xs font-mono text-zinc-400">
              <span>Lean Execution</span>
            </div>
          </div>

          {/* Card 6: Orientació als resultats (Span 2 or 3 depending on look) */}
          <div className="lg:col-span-3 bg-zinc-900 text-white dark:bg-[#111111] dark:text-white border border-zinc-950 dark:border-white/5 rounded-3xl p-8 hover:shadow-lg hover:dark:border-white/10 transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-white/10 dark:bg-[#050505] text-[#3B82F6] border border-white/20 dark:border-white/5 shadow-sm">
                {getIcon("Award")}
              </div>
              <h3 className="text-xl font-display font-bold">
                Orientació rotunda a resultats
              </h3>
              <p className="text-sm text-zinc-400 dark:text-gray-400 font-sans leading-relaxed font-light">
                No ens enlluernem amb el soroll tecnològic de moda. Mantenim els peus a terra: tot disseny, integració d'Intel·ligència Artificial o embut de vendes eCommerce ha de respondre a un increment verificat de la conversió, més automatització d'operacions i un impacte final clar i mesurable en el teu creixement de marca.
              </p>
            </div>
            <div className="mt-6 pt-6 border-t border-zinc-800 dark:border-white/5 flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <span>Mètrica Clau</span>
              <span className="text-[#3B82F6] font-bold font-mono">100% Mesurable</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
