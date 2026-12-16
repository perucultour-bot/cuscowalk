"use client";

import { motion } from "framer-motion";
import { useApp } from "./Providers";
import { Scene } from "./Illustrations";

// Celular: lista vertical con línea de tiempo.
// Tablet y escritorio: mosaico de tarjetas con la foto arriba.
// En escritorio (3 columnas) dos fotos de ciudad ocupan dos columnas para que
// las 10 paradas llenen 4 filas completas: la Plaza de Armas (01) y el mirador
// de San Cristóbal (09). En tablet (2 columnas) todas miden igual: 5 filas.
const WIDE = [0, 8];
export default function Itinerary() {
  const { t } = useApp();
  const last = t.itinerary.stops.length - 1;

  return (
    <section id="itinerary" className="py-8 sm:py-12 lg:py-16">
      <div className="container-cw">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} className="max-w-xl mb-6 sm:mb-12">
          <span className="eyebrow">{t.itinerary.eyebrow}</span>
          <h2 className="mt-3 text-4xl lg:text-5xl">{t.itinerary.title}</h2>
          <p className="mt-4 text-piedra text-lg">{t.itinerary.sub}</p>
        </motion.div>

        <div className="relative sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 lg:gap-6">
          <div
            className="absolute left-6 top-2 bottom-2 w-px sm:hidden"
            style={{ backgroundImage: "repeating-linear-gradient(var(--tw-gradient-stops))", backgroundColor: "transparent" }}
          />
          {t.itinerary.stops.map((stop, i) => {
            const wide = WIDE.includes(i);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className={`relative grid grid-cols-[48px_1fr] gap-5 py-7 sm:flex sm:flex-col sm:gap-0 sm:py-0 sm:rounded sm:overflow-hidden sm:border sm:border-piedra-200 sm:bg-white dark:sm:border-negro-800 dark:sm:bg-negro-800 ${wide ? "lg:col-span-2" : ""}`}
              >
                <div className="w-12 h-12 rounded-full border border-piedra-200 bg-white dark:bg-negro-soft flex items-center justify-center font-mono text-sm text-piedra relative z-10 flex-none sm:absolute sm:top-3 sm:left-3 sm:z-20 sm:w-10 sm:h-10 sm:border-none sm:bg-amarillo sm:text-[#151513] sm:font-semibold sm:shadow">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="flex flex-col gap-5 pb-2 border-b border-piedra-200 dark:border-negro-800 sm:border-none sm:pb-0 sm:gap-0 sm:flex-1">
                  <div className="sm:p-5 sm:order-last">
                    <h3 className="font-serif text-xl">{stop.t}</h3>
                    <p className="text-piedra text-sm mt-2 max-w-md">{stop.d}</p>
                  </div>
                  <div className={`aspect-[4/3] rounded overflow-hidden border border-piedra-200 dark:border-negro-800 sm:rounded-none sm:border-0 sm:order-first ${wide ? "lg:aspect-[11/4]" : ""}`}>
                    {i === last ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src="/images/brindis-pisco-sour.webp" alt="" className="w-full h-full object-cover" loading="lazy" />
                    ) : (
                      <Scene index={i} />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
