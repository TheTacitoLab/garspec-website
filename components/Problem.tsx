import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import ChaosToOrder from "./ChaosToOrder";

export default function Problem() {
  return (
    <section id="problem" className="overflow-x-clip bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-32">
        <div>
          <Reveal>
            <SectionLabel>The problem</SectionLabel>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Tech packs are how garments get made. And how they get ruined.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-mist">
              Every garment that reaches a factory travels as a tech pack — the
              document that specifies its fabrics, construction, measurements,
              colours, and labels. Get it right and sampling goes smoothly. Get
              it wrong and a single error costs £2,000–£8,000 and weeks of
              revisions.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-mist">
              Yet there&rsquo;s no standard way to make one. Designers improvise in
              Illustrator, Excel, Canva, PowerPoint. Every document looks
              different. Factories waste days translating them. And the software
              that was supposed to fix this became bloated per-seat PLM suites
              priced for enterprises — with the basics locked behind
              $95-a-month tiers and onboarding fees.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 text-2xl leading-snug font-semibold text-navy sm:text-[1.7rem]">
              The tools forgot who actually makes clothes: students, founders,
              and small teams.
            </p>
          </Reveal>
        </div>
        <ChaosToOrder />
      </div>
    </section>
  );
}
