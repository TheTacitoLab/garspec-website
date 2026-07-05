"use client";

import { motion, useReducedMotion } from "framer-motion";
import CtaButton from "./CtaButton";
import HeroAnimation from "./HeroAnimation";

export default function Hero() {
  const reduce = useReducedMotion();

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="hero" className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 pb-20 sm:px-8 lg:min-h-[calc(100vh-4rem)] lg:grid-cols-[11fr_10fr] lg:gap-14 lg:pt-8 lg:pb-16">
        <div>
          <motion.h1
            {...enter(0)}
            className="text-5xl leading-[1.06] font-bold tracking-tight text-navy sm:text-6xl"
          >
            One Tool.
            <br />
            Every Tech&nbsp;Pack.
          </motion.h1>
          <motion.p {...enter(0.12)} className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            GarSpec is the visual tech pack builder for designers who&rsquo;d rather
            make garments than wrestle documents. Upload your design, pin your
            specs straight onto it, and export a factory-ready tech pack —
            in hours, not weeks.
          </motion.p>
          <motion.div {...enter(0.24)} className="mt-9">
            <CtaButton className="px-8 py-4 text-lg" />
            <p className="mt-4 text-sm text-mist">
              Free for students. £29/month for everything. Factories always free.
            </p>
          </motion.div>
        </div>

        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 28 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] as const },
              })}
        >
          <HeroAnimation />
        </motion.div>
      </div>
    </section>
  );
}
