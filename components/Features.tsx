import type { ReactNode } from "react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="#1A1A2E"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const FEATURES = [
  {
    title: "A BOM that writes itself.",
    body: "Pin a fabric and it's in your bill of materials — composition, colour, placement. No second document to keep in sync.",
    icon: (
      <Icon>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M9 9v11M3 14.5h18" />
      </Icon>
    ),
  },
  {
    title: "Colour from the actual garment.",
    body: "Click anywhere on your image and GarSpec reads the real colour — any browser, no plugins. Add your Pantone reference and move on.",
    icon: (
      <Icon>
        <path d="M13.5 3.5 20.5 10.5 11 20a2.5 2.5 0 0 1-3.5 0l-3.5-3.5a2.5 2.5 0 0 1 0-3.5Z" />
        <path d="M16 7 8.5 14.5M19.5 15.5s1.5 1.8 1.5 3a1.5 1.5 0 0 1-3 0c0-1.2 1.5-3 1.5-3Z" />
      </Icon>
    ),
  },
  {
    title: "Pins that never drift.",
    body: "Pin positions are mathematically verified — what you place on screen is exactly what prints, at any size.",
    icon: (
      <Icon>
        <circle cx="12" cy="10" r="3.2" />
        <path d="M12 13.2V21M4 10h2.5M17.5 10H20M12 2.5V5" />
      </Icon>
    ),
  },
  {
    title: "A real materials library, included.",
    body: "Seeded with real fabrics, trims, and stitch diagrams — and you can add your own without leaving the canvas. Not a paid add-on.",
    icon: (
      <Icon>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14A2.5 2.5 0 0 0 6.5 22H20" />
        <path d="M9 7.5h6" />
      </Icon>
    ),
  },
  {
    title: "What you see is what exports.",
    body: "Your canvas is a true replica of the PDF page. Preview the exact document any time.",
    icon: (
      <Icon>
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
        <circle cx="12" cy="12" r="2.8" />
      </Icon>
    ),
  },
  {
    title: "Factories view free. Forever.",
    body: "Send a link, they see the live tech pack. No seats to buy, no accounts to manage, no reason for them to print v3 when you're on v7.",
    icon: (
      <Icon>
        <path d="M10 14a4.5 4.5 0 0 0 6.4.4l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.7 1.7" />
        <path d="M14 10a4.5 4.5 0 0 0-6.4-.4l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.7-1.7" />
      </Icon>
    ),
  },
];

export default function Features() {
  return (
    <section id="different" className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <SectionLabel>Built properly</SectionLabel>
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            What makes it different.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={0.05 + (i % 3) * 0.1} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-card">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/60">
                  {feature.icon}
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy">{feature.title}</h3>
                <p className="mt-2.5 leading-relaxed text-mist">{feature.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
