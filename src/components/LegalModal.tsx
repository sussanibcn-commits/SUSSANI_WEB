/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LegalModalProps {
  isOpen: boolean;
  type: "privacy" | "cookies" | "legal" | null;
  onClose: () => void;
}

export default function LegalModal({ isOpen, type, onClose }: LegalModalProps) {
  const getTitle = () => {
    switch (type) {
      case "privacy":
        return "Política de Privacitat";
      case "cookies":
        return "Política de Cookies";
      case "legal":
        return "Avís Legal i Condicions d'Ús";
      default:
        return "";
    }
  };

  return (
    <AnimatePresence>
      {isOpen && type && (
        <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-xs cursor-pointer"
          />

          {/* Modal Content Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative h-full w-full max-w-2xl bg-white dark:bg-zinc-950 p-8 shadow-2xl overflow-y-auto flex flex-col border-l border-zinc-200 dark:border-zinc-800"
          >
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-5 mb-6">
              <h2 className="text-2xl font-display font-semibold text-zinc-900 dark:text-white">
                {getTitle()}
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                aria-label="Tancar"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 text-zinc-600 dark:text-zinc-300 font-sans text-sm space-y-6 leading-relaxed">
              {type === "privacy" && (
                <>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500">Darrera actualització: 8 de juliol de 2026</p>
                  <p>
                    A <strong>Sussani</strong> ens prenem molt seriosament la protecció de les teves dades personals. Aquesta Política de Privacitat descriu com recollim, utilitzem, compartim i protegim la teva informació d'acord amb el Reglament General de Protecció de Dades (RGPD).
                  </p>
                  
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">1. Responsable del Tractament</h3>
                    <p>
                      El responsable del tractament de les dades recollides a través d'aquesta pàgina web és <strong>Sussani S.L.</strong>, amb domicili a Barcelona, Espanya. Pots posar-te en contacte amb nosaltres enviant un correu a <span className="text-[#3B82F6]">sussani.bcn@gmail.com</span>.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">2. Quines dades recollim i amb quina finalitat?</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>
                        <strong>Formulari de contacte:</strong> Recollim el teu nom, correu electrònic, telèfon, empresa i missatge per respondre a les teves consultes i oferir-te els serveis sol·licitats.
                      </li>
                      <li>
                        <strong>Dades de navegació (Cookies):</strong> Recollim informació tècnica (IP, tipus de navegador, interaccions) per analitzar el trànsit, millorar l'experiència de l'usuari i optimitzar el SEO de la web.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">3. Legitimació del Tractament</h3>
                    <p>
                      La base legal per al tractament de les teves dades és el teu <strong>consentiment explícit</strong> en enviar els nostres formularis, així com l'interès legítim de Sussani per millorar el rendiment dels seus productes digitals i garantir la seguretat del lloc web.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">4. Conservació de les dades</h3>
                    <p>
                      Les teves dades personals es conservaran durant el temps estrictament necessari per complir amb les finalitats per a les quals van ser recollides, o fins que en sol·licitis la supressió, sempre que no existeixin obligacions legals que n'exigeixin la conservació.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">5. Els teus drets</h3>
                    <p>
                      Tens dret a accedir, rectificar, oposar-te, limitar el tractament, demanar la portabilitat i suprimir les teves dades personals. Pots exercir aquests drets enviant una sol·licitud per correu electrònic a <span className="text-[#3B82F6]">sussani.bcn@gmail.com</span> adjuntant una còpia del teu document d'identitat.
                    </p>
                  </div>
                </>
              )}

              {type === "cookies" && (
                <>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500">Darrera actualització: 8 de juliol de 2026</p>
                  <p>
                    Aquest lloc web utilitza cookies i tecnologies similars per millorar la teva experiència de navegació, analitzar el rendiment del web i personalitzar el contingut comercial.
                  </p>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">1. Què és una Cookie?</h3>
                    <p>
                      Una cookie és un petit fitxer de text que es desa al teu ordinador o dispositiu mòbil quan visites un lloc web. Ens permet reconèixer el teu dispositiu, recordar les teves preferències i millorar la usabilitat general del web.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">2. Tipus de Cookies que utilitzem</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>
                        <strong>Cookies tècniques o necessàries:</strong> Són imprescindibles per al correcte funcionament de la web (com guardar les teves preferències de tema clar/fosc).
                      </li>
                      <li>
                        <strong>Cookies de rendiment i analítiques:</strong> Ens ajuden a entendre com els visitants interactuen amb la web de Sussani (pàgines més visitades, temps de permanència, errors de càrrega) de forma completament anònima.
                      </li>
                      <li>
                        <strong>Cookies de preferències:</strong> Permeten recordar informació que modifica el comportament o aspecte del web, com l'idioma seleccionat o la regió.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">3. Com gestionar les cookies?</h3>
                    <p>
                      Pots configurar o desactivar l'ús de cookies en qualsevol moment directament des de la configuració del teu navegador d'Internet. Si desactives les cookies, tingues en compte que algunes funcionalitats d'aquesta web podrien no funcionar correctament.
                    </p>
                  </div>
                </>
              )}

              {type === "legal" && (
                <>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500">Darrera actualització: 8 de juliol de 2026</p>
                  <p>
                    En compliment de la Llei 34/2002, d'11 de juliol, de serveis de la societat de la informació i de comerç electrònic (LSSI-CE), s'informa als usuaris dels aspectes legals relatius a l'accés i ús d'aquest lloc web.
                  </p>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">1. Dades Identificatives</h3>
                    <p>
                      El propietari de la pàgina web és <strong>Sussani S.L.</strong>, amb NIF provisional, domicili social a Barcelona, Catalunya, i adreça de correu de contacte <span className="text-[#3B82F6]">sussani.bcn@gmail.com</span>.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">2. Condicions d'Ús</h3>
                    <p>
                      L'accés i ús d'aquest lloc web atribueix la condició d'usuari i implica l'acceptació total de les condicions aquí detallades. L'usuari es compromet a utilitzar els continguts de la web de manera lícita, diligent i correcta.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">3. Propietat Intel·lectual i Industrial</h3>
                    <p>
                      Tots els elements visuals, marques, logotips, codi font, fotografies i continguts d'aquest lloc web són propietat intel·lectual de <strong>Sussani</strong> o de tercers que n'han autoritzat el seu ús. Queda totalment prohibida la reproducció o distribució de qualezvol contingut sense autorització escrita prèvia.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">4. Exclusió de Responsabilitat</h3>
                    <p>
                      Sussani no es fa responsable de les interrupcions de servei, errors en el contingut o virus que puguin afectar el dispositiu de l'usuari. Malgrat això, posem tots els mitjans tècnics de darrera generació per oferir una experiència de navegació segura i fluida.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-2">5. Legislació i Jurisdicció</h3>
                    <p>
                      Aquestes condicions es regeixen per la legislació espanyola. Qualsevol controvèrsia relativa a l'ús d'aquesta web serà sotmesa als jutjats i tribunals de la ciutat de Barcelona.
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 font-medium transition-colors text-sm"
              >
                Acceptar i Tancar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
