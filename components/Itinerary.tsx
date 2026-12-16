"use client";

import { motion } from "framer-motion";
import { useApp } from "./Providers";
import { Scene } from "./Illustrations";

// Celular: lista vertical con línea de tiempo.
// Tablet y escritorio: mosaico de 9 tarjetas, todas del mismo tamaño en escritorio
// (3 filas de 3). En tablet (2 columnas) la Plaza de Armas ocupa el ancho completo
// para que no quede una tarjeta sola. El final del tour (bebida tradicional) va
// como una línea de texto debajo del mosaico, sin foto.
export default function Itinerary() {
  const { t } = useApp();
  const stops = t.itinerary.stops.slice(0, -1);
  const ending = t.itinerary.stops[t.itinerary.stops.length - 1];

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
          {stops.map((stop, i) => {
            const wideOnTablet = i === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className={`relative grid grid-cols-[48px_1fr] gap-5 py-7 sm:flex sm:flex-col sm:gap-0 sm:py-0 sm:rounded sm:overflow-hidden sm:border sm:border-piedra-200 sm:bg-white dark:sm:border-negro-800 dark:sm:bg-negro-800 ${wideOnTablet ? "sm:col-span-2 lg:col-span-1" : ""}`}
              >
                <div className="w-12 h-12 rounded-full border border-piedra-200 bg-white dark:bg-negro-soft flex items-center justify-center font-mono text-sm text-piedra relative z-10 flex-none sm:absolute sm:top-3 sm:left-3 sm:z-20 sm:w-10 sm:h-10 sm:border-none sm:bg-amarillo sm:text-[#151513] sm:font-semibold sm:shadow">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="flex flex-col gap-5 pb-2 border-b border-piedra-200 dark:border-negro-800 sm:border-none sm:pb-0 sm:gap-0 sm:flex-1">
                  <div className="sm:p-5 sm:order-last">
                    <h3 className="font-serif text-xl">{stop.t}</h3>
                    <p className="text-piedra text-sm mt-2 max-w-md">{stop.d}</p>
                  </div>
                  <div className={`aspect-[4/3] rounded overflow-hidden border border-piedra-200 dark:border-negro-800 sm:rounded-none sm:border-0 sm:order-first ${wideOnTablet ? "sm:aspect-[11/4] lg:aspect-[4/3]" : ""}`}>
                    <Scene index={i} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-6 sm:mt-8 pl-[68px] sm:pl-0 text-piedra">
          <span className="font-serif text-lg text-[#151513] dark:text-crema">{ending.t}:</span> {ending.d}
        </p>
      </div>
    </section>
  );
}
