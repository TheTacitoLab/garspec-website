import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const STEPS = [
  {
    n: "01",
    title: "Upload your design.",
    body: "Sketches, CADs, photos — drop them in once, use them across every page of your pack.",
  },
  {
    n: "02",
    title: "Pin your specs onto it.",
    body: "Five layers — Fabrics & Trims, Construction, Measurements, Colourways, Branding & Labels — each pin precise to the pixel, each one numbered the way factories expect (F1, T2, C1.1).",
  },
  {
    n: "03",
    title: "Export a factory-ready PDF.",
    body: "One page in the app is one page in the PDF — same layout, same positions, no surprises. Callouts grouped by view and by layer, notes space included, a share link your factory can open free.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-white">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <SectionLabel>How it works</SectionLabel>
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Three steps. That&rsquo;s the whole workflow.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={0.1 + i * 0.12} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-line bg-cream/60 p-7">
                <span className="text-sm font-bold tracking-widest text-navy/40">{step.n}</span>
                <h3 className="mt-3 text-xl font-bold text-navy">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
