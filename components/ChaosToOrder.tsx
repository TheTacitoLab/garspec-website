"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * The chaos → order moment: a scatter of overlapping document scraps
 * (spreadsheet fragments, sticky notes) drifts, then snaps into one clean,
 * aligned tech pack page as the section scrolls into view.
 */

type Piece = {
  key: string;
  // final position inside the page, in % of the page box
  style: React.CSSProperties;
  // scattered offset
  x: number;
  y: number;
  rotate: number;
  className?: string;
  children: React.ReactNode;
};

function GridLines() {
  return (
    <div className="grid h-full grid-cols-3 gap-px overflow-hidden rounded-[3px] bg-line p-px">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="bg-white" />
      ))}
    </div>
  );
}

function TextBars({ widths }: { widths: string[] }) {
  return (
    <div className="flex h-full flex-col justify-center gap-1.5">
      {widths.map((w, i) => (
        <div key={i} className="h-1.5 rounded-full bg-navy/15" style={{ width: w }} />
      ))}
    </div>
  );
}

const PIECES: Piece[] = [
  {
    key: "header",
    style: { left: "4%", top: "5%", width: "92%", height: "13%" },
    x: -110, y: -70, rotate: -8,
    children: (
      <div className="flex h-full items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-sm bg-lime" />
          <div className="h-2 w-24 rounded-full bg-navy/70" />
        </div>
        <div className="h-2 w-14 rounded-full bg-navy/15" />
      </div>
    ),
  },
  {
    key: "flat",
    style: { left: "4%", top: "22%", width: "44%", height: "56%" },
    x: 150, y: -50, rotate: 10,
    children: (
      <svg viewBox="0 0 200 190" className="h-full w-full p-2" aria-hidden="true">
        <path
          d="M64 34 L86 29 Q100 45 114 29 L136 34 L166 60 L151 78 L130 62 L132 168 L68 168 L70 62 L49 78 L34 60 Z"
          fill="#FBFAF7" stroke="#1A1A2E" strokeWidth="1.6" strokeOpacity="0.7" strokeLinejoin="round"
        />
        <path d="M70 156 L130 156" stroke="#1A1A2E" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="3 3" />
      </svg>
    ),
  },
  {
    key: "bom",
    style: { left: "52%", top: "22%", width: "44%", height: "34%" },
    x: -170, y: 90, rotate: -13,
    children: <GridLines />,
  },
  {
    key: "measure",
    style: { left: "52%", top: "60%", width: "44%", height: "18%" },
    x: 180, y: 70, rotate: 12,
    className: "!bg-amber-50 !border-amber-200/80",
    children: <TextBars widths={["70%", "45%", "58%"]} />,
  },
  {
    key: "colours",
    style: { left: "4%", top: "82%", width: "44%", height: "13%" },
    x: 70, y: -130, rotate: 6,
    children: (
      <div className="flex h-full items-center gap-2 px-3">
        <div className="h-3.5 w-3.5 rounded-full bg-navy" />
        <div className="h-3.5 w-3.5 rounded-full bg-lime" />
        <div className="h-3.5 w-3.5 rounded-full bg-[#8A8AA0]" />
        <div className="h-3.5 w-3.5 rounded-full border border-line bg-cream" />
        <div className="ml-1 h-1.5 w-12 rounded-full bg-navy/15" />
      </div>
    ),
  },
  {
    key: "notes",
    style: { left: "52%", top: "82%", width: "44%", height: "13%" },
    x: -70, y: 150, rotate: -5,
    children: <TextBars widths={["85%", "60%"]} />,
  },
];

const SPRING = { type: "spring", stiffness: 70, damping: 16 } as const;

export default function ChaosToOrder() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  // The server (and no-JS, and reduced-motion) renders the assembled page.
  // Only after mount — for users who get animation — do the scraps jump to
  // their scattered positions (instantly, below the fold) and then snap
  // together when scrolled into view.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!reduce) setArmed(true);
  }, [reduce]);
  const assembled = !armed || inView;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A messy scatter of document scraps — spreadsheet fragments and sticky notes — snaps into one clean, aligned tech pack page."
      className="relative mx-auto w-full max-w-lg"
    >
      <div className="relative aspect-[297/210]" aria-hidden="true">
        {/* the page itself */}
        <motion.div
          className="absolute inset-0 rounded-lg border border-line bg-white shadow-card-lg"
          initial={false}
          animate={{ opacity: assembled ? 1 : 0 }}
          transition={assembled && armed ? { duration: 0.5, delay: 0.45 } : { duration: 0 }}
        />
        {PIECES.map((piece, i) => (
          <motion.div
            key={piece.key}
            className={`absolute rounded-md border border-line bg-white ${piece.className ?? ""}`}
            style={piece.style}
            initial={false}
            animate={
              assembled
                ? { x: 0, y: 0, rotate: 0, boxShadow: "0 0 0 rgba(26,26,46,0)" }
                : {
                    x: piece.x,
                    y: piece.y,
                    rotate: piece.rotate,
                    boxShadow: "0 10px 24px rgba(26,26,46,0.14)",
                  }
            }
            transition={assembled && armed ? { ...SPRING, delay: i * 0.06 } : { duration: 0 }}
          >
            {/* gentle drift while still scattered */}
            <motion.div
              className="h-full w-full"
              initial={false}
              animate={
                assembled
                  ? { y: 0 }
                  : {
                      y: [0, -6, 0],
                      transition: { repeat: Infinity, duration: 3 + i * 0.5, ease: "easeInOut" },
                    }
              }
            >
              {piece.children}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
