/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ContactFormData } from "../types";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Linkedin, Twitter, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const INTEREST_OPTIONS = [
  { value: "ecommerce", label: "eCommerce i Canals de Venda" },
  { value: "negocis-digitals", label: "Creació de Negocis Digitals" },
  { value: "ia", label: "Intel·ligència Artificial i Automatització" },
  { value: "estrategia", label: "Estratègia i Transformació Digital" },
  { value: "altres", label: "Altres consultes generals" }
];

export default function Contacte() {
  const [formData, setFormData] = useState<ContactFormData>({
    nom: "",
    empresa: "",
    email: "",
    telefon: "",
    missatge: "",
    interes: "ecommerce"
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});

  const validateForm = (): boolean => {
    const tempErrors: Partial<Record<keyof ContactFormData, string>> = {};
    let isValid = true;

    if (!formData.nom.trim()) {
      tempErrors.nom = "El nom és obligatori";
      isValid = false;
    }

    if (!formData.email.trim()) {
      tempErrors.email = "El correu electrònic és obligatori";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "El correu electrònic no és vàlid";
      isValid = false;
    }

    if (!formData.missatge.trim()) {
      tempErrors.missatge = "El missatge no pot estar buit";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus("loading");

    // Simulate API request
    setTimeout(() => {
      setStatus("success");
      setFormData({
        nom: "",
        empresa: "",
        email: "",
        telefon: "",
        missatge: "",
        interes: "ecommerce"
      });
    }, 1500);
  };

  return (
    <section id="contacte" className="py-24 md:py-32 bg-zinc-50 dark:bg-[#050505] border-t border-zinc-100 dark:border-white/5 relative overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-[#3B82F6]/5 dark:bg-[#3B82F6]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Contact info & Custom Map */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-[#3B82F6] uppercase block">
                CONTACTE
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-light tracking-tight text-zinc-950 dark:text-white leading-tight">
                Estàs preparat per donar-li forma al futur?
              </h2>
              <p className="text-base text-zinc-600 dark:text-gray-400 font-sans font-light leading-relaxed">
                Parlem sobre el teu projecte. Tant si vols escalar una botiga eCommerce com si vols automatitzar el teu flux operatiu o llançar una nova startup digital a Barcelona, som aquí per ajudar-te a triomfar.
              </p>
            </div>

            {/* Direct Contact details */}
            <div className="space-y-6">
              <a
                href="mailto:sussani.bcn@gmail.com"
                className="flex items-center space-x-4 p-4 rounded-2xl bg-white dark:bg-[#111111] border border-zinc-200/50 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/10 hover:shadow-sm transition-all duration-300 group"
              >
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-[#050505] text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white dark:group-hover:bg-[#3B82F6] dark:group-hover:text-black transition-all duration-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 block font-semibold">ENVIA UN CORREU</span>
                  <span className="text-base font-bold text-zinc-900 dark:text-white font-display">sussani.bcn@gmail.com</span>
                </div>
              </a>

              <a
                href="tel:+34699974693"
                className="flex items-center space-x-4 p-4 rounded-2xl bg-white dark:bg-[#111111] border border-zinc-200/50 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/10 hover:shadow-sm transition-all duration-300 group"
              >
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-[#050505] text-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white dark:group-hover:bg-[#3B82F6] dark:group-hover:text-black transition-all duration-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 block font-semibold">TRUCA'NS</span>
                  <span className="text-base font-bold text-zinc-900 dark:text-white font-display">+34 699 974 693</span>
                </div>
              </a>

              <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white dark:bg-[#111111] border border-zinc-200/50 dark:border-white/5">
                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-[#050505] text-[#3B82F6]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 block font-semibold">SEU CENTRAL</span>
                  <span className="text-base font-bold text-zinc-900 dark:text-white font-display">Barcelona, Catalunya</span>
                </div>
              </div>
            </div>

            {/* Custom SVG Map Grid representing Barcelona */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">
                HUB SUSSANI LOCATOR
              </span>
              <div className="h-[180px] bg-zinc-100 dark:bg-[#111111] rounded-3xl border border-zinc-200/60 dark:border-white/5 relative overflow-hidden flex items-center justify-center p-4">
                {/* Minimalist Grid representing Eixample blocks */}
                <svg className="absolute inset-0 h-full w-full stroke-zinc-200/80 dark:stroke-white/5 fill-none" strokeWidth="1.5">
                  <g transform="rotate(-15, 100, 100)">
                    {/* Horizontal blocks */}
                    <line x1="-50" y1="30" x2="400" y2="30" strokeWidth="4" />
                    <line x1="-50" y1="70" x2="400" y2="70" strokeWidth="4" />
                    <line x1="-50" y1="110" x2="400" y2="110" strokeWidth="4" />
                    <line x1="-50" y1="150" x2="400" y2="150" strokeWidth="4" />
                    <line x1="-50" y1="190" x2="400" y2="190" strokeWidth="4" />
                    
                    {/* Vertical blocks */}
                    <line x1="40" y1="-50" x2="40" y2="250" strokeWidth="4" />
                    <line x1="100" y1="-50" x2="100" y2="250" strokeWidth="4" />
                    <line x1="160" y1="-50" x2="160" y2="250" strokeWidth="4" />
                    <line x1="220" y1="-50" x2="220" y2="250" strokeWidth="4" />
                    <line x1="280" y1="-50" x2="280" y2="250" strokeWidth="4" />
                  </g>
                </svg>

                {/* Diagonal Diagonal Ave (Avinguda Diagonal, Barcelona) */}
                <svg className="absolute inset-0 h-full w-full stroke-zinc-300 dark:stroke-zinc-700/50 fill-none" strokeWidth="2.5">
                  <line x1="-20" y1="160" x2="350" y2="-10" />
                </svg>

                {/* Pulsing GPS Marker */}
                <div className="absolute top-[48%] left-[52%] z-25 flex items-center justify-center">
                  <span className="absolute inline-flex h-8 w-8 rounded-full bg-[#3B82F6] opacity-35 animate-ping" />
                  <span className="absolute inline-flex h-5 w-5 rounded-full bg-[#3B82F6] opacity-75 animate-pulse" />
                  <div className="relative h-3 w-3 bg-zinc-950 dark:bg-white rounded-full border-2 border-white dark:border-zinc-950 flex items-center justify-center shadow-lg" />
                </div>

                {/* Label Overlay */}
                <div className="absolute bottom-3 left-3 bg-white/80 dark:bg-black/85 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-zinc-200/50 dark:border-white/5 text-[10px] font-mono font-bold text-zinc-700 dark:text-zinc-300">
                  SOM SUSSANI OFFICE • BCN
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white dark:bg-[#111111] border border-zinc-200/60 dark:border-white/5 rounded-3xl p-8 md:p-10 shadow-lg hover:dark:border-white/10 transition-all duration-300">
            
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-12 flex flex-col items-center text-center space-y-6"
                >
                  <div className="h-16 w-16 bg-emerald-100 dark:bg-emerald-950 text-emerald-500 dark:text-emerald-400 rounded-2xl flex items-center justify-center">
                    <CheckCircle2 className="h-10 w-10 animate-bounce" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-light text-zinc-950 dark:text-white tracking-tight">
                      Missatge enviat correctament!
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 font-sans font-light max-w-sm leading-relaxed mx-auto">
                      Gràcies per posar-te en contacte amb Som Sussani. Hem rebut les teves dades correctament i un dels nostres experts analitzarà el teu cas. Et respondrem en menys de 24 hores laborables.
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus("idle")}
                    className="px-8 py-3.5 rounded-full bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Enviar un altre missatge
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-xl font-display font-bold text-zinc-950 dark:text-white pb-4 border-b border-zinc-100 dark:border-white/5">
                    Proposa el teu projecte
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="nom" className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        value={formData.nom}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border bg-zinc-50/50 dark:bg-[#050505] font-sans text-sm text-zinc-900 dark:text-white focus:outline-hidden transition-all ${
                          errors.nom
                            ? "border-red-400 focus:border-red-500"
                            : "border-zinc-200 dark:border-white/5 focus:border-[#3B82F6] dark:focus:border-[#3B82F6] focus:bg-white dark:focus:bg-[#050505]"
                        }`}
                        placeholder="Ex: Marc Sala"
                      />
                      {errors.nom && (
                        <p className="text-xs text-red-500 font-medium flex items-center space-x-1 mt-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>{errors.nom}</span>
                        </p>
                      )}
                    </div>

                    {/* Company */}
                    <div className="space-y-1.5">
                      <label htmlFor="empresa" className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                        Empresa (Opcional)
                      </label>
                      <input
                        type="text"
                        id="empresa"
                        name="empresa"
                        value={formData.empresa}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border bg-zinc-50/50 dark:bg-[#050505] border-zinc-200 dark:border-white/5 focus:border-[#3B82F6] dark:focus:border-[#3B82F6] focus:outline-hidden transition-all text-sm font-sans text-zinc-900 dark:text-white focus:bg-white dark:focus:bg-[#050505]"
                        placeholder="Ex: Sussani Studio"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                        Correu electrònic *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border bg-zinc-50/50 dark:bg-[#050505] font-sans text-sm text-zinc-900 dark:text-white focus:outline-hidden transition-all ${
                          errors.email
                            ? "border-red-400 focus:border-red-500"
                            : "border-zinc-200 dark:border-white/5 focus:border-[#3B82F6] dark:focus:border-[#3B82F6] focus:bg-white dark:focus:bg-[#050505]"
                        }`}
                        placeholder="Ex: marc@empresa.com"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 font-medium flex items-center space-x-1 mt-1">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="telefon" className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                        Telèfon de contacte
                      </label>
                      <input
                        type="tel"
                        id="telefon"
                        name="telefon"
                        value={formData.telefon}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border bg-zinc-50/50 dark:bg-[#050505] border-zinc-200 dark:border-white/5 focus:border-[#3B82F6] dark:focus:border-[#3B82F6] focus:outline-hidden transition-all text-sm font-sans text-zinc-900 dark:text-white focus:bg-white dark:focus:bg-[#050505]"
                        placeholder="Ex: +34 600 000 000"
                      />
                    </div>
                  </div>

                  {/* Area of Interest Selection */}
                  <div className="space-y-1.5">
                    <label htmlFor="interes" className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Àrea d'interès principal
                    </label>
                    <select
                      id="interes"
                      name="interes"
                      value={formData.interes}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border bg-zinc-50/50 dark:bg-[#050505] border-zinc-200 dark:border-white/5 focus:border-[#3B82F6] dark:focus:border-[#3B82F6] focus:outline-hidden transition-all text-sm font-sans text-zinc-900 dark:text-white focus:bg-white dark:focus:bg-[#050505]"
                    >
                      {INTEREST_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="missatge" className="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                      Descriu breument la teva idea o repte *
                    </label>
                    <textarea
                      id="missatge"
                      name="missatge"
                      rows={4}
                      value={formData.missatge}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border bg-zinc-50/50 dark:bg-[#050505] font-sans text-sm text-zinc-900 dark:text-white focus:outline-hidden transition-all ${
                        errors.missatge
                          ? "border-red-400 focus:border-red-500"
                          : "border-zinc-200 dark:border-white/5 focus:border-[#3B82F6] dark:focus:border-[#3B82F6] focus:bg-white dark:focus:bg-[#050505]"
                      }`}
                      placeholder="Explica'ns breument què busques aconseguir, quines tecnologies utilitzes o en quina fase es troba el teu eCommerce/Projecte digital..."
                    />
                    {errors.missatge && (
                      <p className="text-xs text-red-500 font-medium flex items-center space-x-1 mt-1">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.missatge}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full inline-flex items-center justify-center px-8 py-4 rounded-full bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 font-medium text-white transition-all text-sm border border-transparent shadow-md cursor-pointer disabled:opacity-50 select-none group"
                  >
                    {status === "loading" ? (
                      <span className="flex items-center space-x-2">
                        <span className="h-4 w-4 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin" />
                        <span>Enviant sol·licitud...</span>
                      </span>
                    ) : (
                      <span className="flex items-center justify-center space-x-2">
                        <span>Enviar Missatge</span>
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                      </span>
                    )}
                  </button>

                  <p className="text-center text-[10px] text-zinc-400 dark:text-zinc-500 leading-snug font-mono">
                    En enviar acceptes la nostra Política de Privacitat d'acord amb el RGPD. No compartirem mai les teves dades comercials amb tercers.
                  </p>
                </form>
              )}
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}
