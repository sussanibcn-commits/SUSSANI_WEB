/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, Code2, Rocket, Briefcase, BookOpen, RefreshCw, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

const ADN_ITEMS = [
  {
    icon: Sparkles,
    title: "Innovació activa",
    desc: "No ens limitem a seguir tendències; creem noves solucions que obren noves vies de creixement."
  },
  {
    icon: Code2,
    title: "Tecnologia d'alt nivell",
    desc: "Escollim i desenvolupem arquitectures digitals robustes, escalables i optimitzades pel demà."
  },
  {
    icon: Rocket,
    title: "Emprenedoria real",
    desc: "Acompanyem idees amb mètode i mentalitat de fundador per convertir propostes en realitats."
  },
  {
    icon: Briefcase,
    title: "Negocis digitals sòlids",
    desc: "Dissenyem estratègies enfocades a la viabilitat econòmica i a la generació de valor recurrent."
  },
  {
    icon: BookOpen,
    title: "Aprenentatge continu",
    desc: "L'ecosistema digital canvia diàriament; la nostra prioritat és estudiar i aplicar les noves oportunitats."
  },
  {
    icon: RefreshCw,
    title: "Adaptació al futur",
    desc: "Preparem el teu equip i la teva organització per assumir amb èxit els futurs reptes del mercat."
  }
];

const STATS_ITEMS = [
  { value: "+15M€", label: "Transaccionat en eCommerce" },
  { value: "+50", label: "Projectes llançats amb èxit" },
  { value: "4.9/5", label: "Satisfacció dels nostres socis" },
  { value: "100%", label: "Orientació a la innovació" }
];

export default function QuiSom() {
  return (
    <section id="qui-som" className="py-24 md:py-32 bg-zinc-50 dark:bg-[#050505] relative border-y border-zinc-100 dark:border-white/5 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#3B82F6]/5 dark:bg-[#3B82F6]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
          
          {/* Left Column: Vision & Narrative */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#3B82F6] uppercase block">
                QUI SOM
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-light tracking-tight text-zinc-950 dark:text-white leading-tight">
                Més que una agència, som la teva plataforma de creixement digital.
              </h2>
            </div>

            <div className="space-y-6 text-zinc-600 dark:text-zinc-400 font-sans text-base font-light leading-relaxed">
              <p>
                A <strong>Sussani</strong> no entenem els negocis digitals com a simples projectes aïllats o contractes de serveis. Ens presentem com un aliat compromès que construeix oportunitats autèntiques dins l'ecosistema d'Internet.
              </p>
              <p>
                Creiem profundament que l'emprenedoria, combinada amb la tecnologia moderna i l'automatització intel·ligent, té el poder de transformar qualsevol organització. Per això, el nostre focus està a establir relacions a llarg termini basades en la credibilitat, l'esforç compartit i els resultats contrastats.
              </p>
              <p className="font-semibold text-zinc-900 dark:text-white font-normal italic">
                "No construïm només pàgines web o canals de venda; dissenyem motors digitals preparats per perdurar i liderar."
              </p>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-zinc-200 dark:border-white/5">
              {STATS_ITEMS.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="text-3xl font-display font-black text-zinc-950 dark:text-white block">
                    {stat.value}
                  </span>
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 block leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: ADN Points Grid */}
          <div className="lg:col-span-7 bg-white dark:bg-[#111111] border border-zinc-200/60 dark:border-white/5 rounded-3xl p-8 md:p-10 shadow-lg hover:dark:border-white/10 transition-all duration-300">
            <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white mb-8 flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
              <span>Els pilars fonamentals del nostre ADN</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {ADN_ITEMS.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="flex flex-col space-y-3 group">
                    <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-zinc-50 dark:bg-[#050505] border border-zinc-200/50 dark:border-white/5 text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white dark:group-hover:bg-[#3B82F6] dark:group-hover:text-black transition-all duration-300">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-zinc-900 dark:text-white group-hover:text-[#3B82F6] transition-colors mb-1.5">
                        {item.title}
                      </h4>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed font-light">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
