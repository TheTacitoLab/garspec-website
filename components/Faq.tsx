"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const ITEMS = [
  {
    q: "Do factories need an account?",
    a: "No. You send a link; they view free, forever.",
  },
  {
    q: "Can I try it first?",
    a: "14 days, no card. And students are free permanently.",
  },
  {
    q: "What do I actually export?",
    a: "A landscape A4, factory-standard PDF — plus Excel for your BOM and specs.",
  },
  {
    q: "I've never made a tech pack.",
    a: "GarSpec is guided — seven sections in the order factories expect, with a seeded library so you're never starting blank.",
  },
  {
    q: "What happens to my data?",
    a: "Yours, exportable, hosted in the EU (UK/EU data residency).",
  },
  {
    q: "When does it launch?",
    a: "Soon. Early access members get in first, at the founding rate.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <SectionLabel>Questions</SectionLabel>
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Asked, answered.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-white shadow-card">
            {ITEMS.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-navy transition-colors hover:bg-cream/60 sm:text-lg"
                    >
                      {item.q}
                      <motion.svg
                        viewBox="0 0 20 20"
                        className="h-5 w-5 shrink-0 text-mist"
                        initial={false}
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: reduce ? 0 : 0.2 }}
                        aria-hidden="true"
                      >
                        <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </motion.svg>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-button-${i}`}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 leading-relaxed text-mist">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
