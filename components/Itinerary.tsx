"use client";

import { motion } from "framer-motion";
import { useApp } from "./Providers";
import { Scene } from "./Illustrations";

// Celular: número + nombre arriba y la foto a todo el ancho debajo.
// Tablet y escritorio: mosaico de 9 tarjetas, todas del mismo tamaño en escritorio
// (3 filas de 3). En tablet (2 columnas) la Plaza de Armas ocupa el ancho completo
// para que no quede una tarjeta sola.
export default function Itinerary() {
  const { t } = useApp();

  return (
    <section id="itinerary" className="py-8 sm:py-12 lg:py-16">
      <div className="container-cw">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} className="max-w-xl mb-5 sm:mb-8">
          <span className="eyebrow">{t.itinerary.eyebrow}</span>
          <h2 className="mt-3 text-4xl lg:text-5xl">{t.itinerary.title}</h2>
          <p className="mt-3 text-piedra text-lg">{t.itinerary.sub}</p>
        </motion.div>

        <div className="divide-y divide-piedra-200 dark:divide-negro-800 sm:divide-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 lg:gap-6">
          {t.itinerary.stops.map((stop, i) => {
            const wideOnTablet = i === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className={`relative grid grid-cols-[36px_1fr] gap-x-3 gap-y-4 py-6 first:pt-0 sm:flex sm:flex-col sm:gap-0 sm:py-0 sm:first:pt-0 sm:rounded sm:overflow-hidden sm:border sm:border-piedra-200 sm:bg-white dark:sm:border-negro-800 dark:sm:bg-negro-800 ${wideOnTablet ? "sm:col-span-2 lg:col-span-1" : ""}`}
              >
                <div className="w-9 h-9 rounded-full bg-amarillo text-[#151513] font-mono font-semibold text-sm flex items-center justify-center flex-none sm:absolute sm:top-3 sm:left-3 sm:z-20 sm:w-10 sm:h-10 sm:shadow">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="sm:p-5 sm:order-last">
                  <h3 className="font-serif text-xl leading-tight">{stop.t}</h3>
                  <p className="text-piedra text-base mt-1.5 leading-relaxed">{stop.d}</p>
                </div>
                <div className={`col-span-2 aspect-[4/3] rounded overflow-hidden sm:rounded-none sm:order-first ${wideOnTablet ? "sm:aspect-[11/4] lg:aspect-[4/3]" : ""}`}>
                  <Scene index={i} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
