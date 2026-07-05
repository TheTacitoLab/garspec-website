"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * The signature hero animation: a garment flat on which annotation pins
 * drop in one by one (F1, T1, M1, C1.1, B1). As each pin lands, the
 * matching row slides into the bill of materials beside it. Loops gently.
 *
 * With prefers-reduced-motion, the finished state renders statically.
 */

type Pin = {
  code: string;
  // anchor point on the garment (SVG coords, viewBox 0 0 400 440)
  ax: number;
  ay: number;
  // chip (label badge) top-left corner
  cx: number;
  cy: number;
  w: number;
};

const PINS: Pin[] = [
  { code: "F1", ax: 190, ay: 245, cx: 44, cy: 216, w: 44 },
  { code: "T1", ax: 230, ay: 86, cx: 296, cy: 44, w: 44 },
  { code: "M1", ax: 200, ay: 318, cx: 302, cy: 342, w: 46 },
  { code: "C1.1", ax: 310, ay: 152, cx: 328, cy: 226, w: 58 },
  { code: "B1", ax: 200, ay: 96, cx: 64, cy: 56, w: 44 },
];

const BOM_ROWS = [
  { code: "F1", name: "Body fabric", spec: "Cotton jersey · 240 gsm" },
  { code: "T1", name: "Neck rib", spec: "1×1 rib, self colour" },
  { code: "M1", name: "Chest width", spec: "54 cm · size M" },
  { code: "C1.1", name: "Colourway", spec: "Pantone 19-4007 TCX" },
  { code: "B1", name: "Neck label", spec: "Woven, back neck" },
];

const CHIP_H = 26;
const PIN_COUNT = PINS.length;
const HOLD_TICKS = 3; // pause with everything visible before the loop resets
const CYCLE = PIN_COUNT + HOLD_TICKS + 1;
const TICK_MS = 950;

/** Point on the chip edge the leader line leaves from (nearest corner-ish). */
function chipExit(pin: Pin) {
  const midX = pin.cx + pin.w / 2;
  const midY = pin.cy + CHIP_H / 2;
  const x = pin.ax > midX ? pin.cx + pin.w : pin.ax < pin.cx ? pin.cx : midX;
  const y = pin.ay > midY + CHIP_H ? pin.cy + CHIP_H : pin.ay < pin.cy - CHIP_H ? pin.cy : midY;
  return { x, y };
}

export default function HeroAnimation() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = setInterval(() => setStep((s) => (s + 1) % CYCLE), TICK_MS);
    return () => clearInterval(id);
  }, [reduce, inView]);

  // With reduced motion, show the completed annotation.
  const activeCount = reduce ? PIN_COUNT : Math.min(step, PIN_COUNT);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-line bg-white p-4 shadow-card-lg sm:p-6"
      role="img"
      aria-label="A garment flat being annotated: pins F1, T1, M1, C1.1 and B1 drop onto the drawing, and a bill of materials builds itself row by row beside it."
    >
      <div className="grid gap-4 sm:grid-cols-[3fr_2fr] sm:gap-5" aria-hidden="true">
        {/* ————— Garment flat ————— */}
        <div className="relative self-center">
          <svg viewBox="0 0 400 420" className="h-auto w-full">
            {/* tee outline */}
            <path
              d="M112 90 L166 78 Q200 128 234 78 L288 90 L352 156 L318 196 L274 162 L282 380 L118 380 L126 162 L82 196 L48 156 Z"
              fill="#FBFAF7"
              stroke="#1A1A2E"
              strokeWidth="2"
              strokeOpacity="0.8"
              strokeLinejoin="round"
            />
            {/* back neckline + rib */}
            <path d="M166 78 Q200 96 234 78" fill="none" stroke="#1A1A2E" strokeWidth="1.5" strokeOpacity="0.45" />
            <path d="M170 82 Q200 122 230 82" fill="none" stroke="#1A1A2E" strokeWidth="1.2" strokeOpacity="0.3" />
            {/* stitch lines: sleeve hems + bottom hem */}
            <path d="M60 164 L92 190" stroke="#1A1A2E" strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="4 4" />
            <path d="M340 164 L308 190" stroke="#1A1A2E" strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="4 4" />
            <path d="M120 366 L280 366" stroke="#1A1A2E" strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="4 4" />

            {/* M1 measurement line across the chest */}
            <motion.g
              initial={false}
              animate={{ opacity: activeCount >= 3 ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.path
                d="M132 318 L268 318"
                stroke="#1A1A2E"
                strokeWidth="1.5"
                strokeOpacity="0.55"
                initial={false}
                animate={{ pathLength: activeCount >= 3 ? 1 : 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
              <path d="M132 310 L132 326" stroke="#1A1A2E" strokeWidth="1.5" strokeOpacity="0.55" />
              <path d="M268 310 L268 326" stroke="#1A1A2E" strokeWidth="1.5" strokeOpacity="0.55" />
            </motion.g>

            {/* pins */}
            {PINS.map((pin, i) => {
              const on = activeCount >= i + 1;
              const exit = chipExit(pin);
              return (
                <g key={pin.code}>
                  {/* leader line */}
                  <motion.line
                    x1={exit.x}
                    y1={exit.y}
                    x2={pin.ax}
                    y2={pin.ay}
                    stroke="#1A1A2E"
                    strokeWidth="1.5"
                    strokeOpacity="0.5"
                    initial={false}
                    animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                    transition={
                      on
                        ? { pathLength: { duration: 0.35, delay: 0.15, ease: "easeOut" }, opacity: { duration: 0.1, delay: 0.15 } }
                        : { duration: 0.25 }
                    }
                  />
                  {/* anchor dot */}
                  <motion.circle
                    cx={pin.ax}
                    cy={pin.ay}
                    r="5"
                    fill="#C8F000"
                    stroke="#1A1A2E"
                    strokeWidth="2.5"
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                    initial={false}
                    animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }}
                    transition={
                      on
                        ? { type: "spring", stiffness: 500, damping: 18 }
                        : { duration: 0.25 }
                    }
                  />
                  {/* code chip */}
                  <motion.g
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                    initial={false}
                    animate={{ scale: on ? 1 : 0.6, opacity: on ? 1 : 0, y: on ? 0 : -8 }}
                    transition={
                      on
                        ? { type: "spring", stiffness: 380, damping: 20, delay: 0.3 }
                        : { duration: 0.25 }
                    }
                  >
                    <rect x={pin.cx} y={pin.cy} width={pin.w} height={CHIP_H} rx={CHIP_H / 2} fill="#1A1A2E" />
                    <text
                      x={pin.cx + pin.w / 2}
                      y={pin.cy + CHIP_H / 2 + 4.5}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="600"
                      fill="#FFFFFF"
                      fontFamily="inherit"
                    >
                      {pin.code}
                    </text>
                  </motion.g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* ————— Bill of materials ————— */}
        <div className="flex flex-col rounded-xl border border-line bg-cream/70 p-4">
          <p className="text-[11px] font-semibold tracking-widest text-mist uppercase">
            Bill of materials
          </p>
          <p className="mt-0.5 mb-3 text-[11px] text-mist/80">Builds itself from your pins</p>
          <ul className="flex flex-col gap-1.5">
            {BOM_ROWS.map((row, i) => {
              const on = activeCount >= i + 1;
              return (
                <motion.li
                  key={row.code}
                  className="flex items-start gap-2 rounded-lg px-2 py-1.5"
                  initial={false}
                  animate={
                    on
                      ? {
                          opacity: 1,
                          x: 0,
                          backgroundColor: ["rgba(200,240,0,0.22)", "rgba(200,240,0,0)"],
                        }
                      : { opacity: 0, x: -10, backgroundColor: "rgba(200,240,0,0)" }
                  }
                  transition={
                    on
                      ? {
                          default: { duration: 0.35, delay: 0.4, ease: "easeOut" },
                          backgroundColor: { duration: 1.4, delay: 0.5 },
                        }
                      : { duration: 0.2 }
                  }
                >
                  <span className="mt-px inline-block shrink-0 rounded bg-lime px-1.5 py-0.5 text-[10px] font-bold text-navy">
                    {row.code}
                  </span>
                  <span className="min-w-0 text-[12px] leading-snug">
                    <span className="font-semibold text-navy">{row.name}</span>
                    <span className="block text-mist">{row.spec}</span>
                  </span>
                </motion.li>
              );
            })}
          </ul>
          <div className="mt-auto hidden border-t border-line pt-3 sm:block">
            <p className="text-[11px] text-mist/80">
              Export preview · <span className="font-medium text-navy">TP-0147 — Boxy Tee</span> · A4 landscape
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
