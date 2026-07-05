import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import CtaButton from "./CtaButton";

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0" aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="#C8F000" />
      <path d="M6 10.2l2.6 2.6L14 7.4" fill="none" stroke="#1A1A2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const TIERS = [
  {
    name: "Student",
    price: "Free",
    period: "",
    highlight: false,
    features: [
      "Verified university email",
      "3 active products",
      "Every feature",
      "GarSpec-branded exports",
    ],
    note: "For coursework, portfolios, and learning the industry standard.",
  },
  {
    name: "Founder",
    price: "£29",
    period: "/month",
    highlight: true,
    features: [
      "Everything. All five annotation layers, grading, the materials library",
      "PDF and Excel export, versioning",
      "Unlimited free factory access",
      "One seat, unlimited products",
      "14-day trial, no card",
      "30-day money-back — no conditions",
    ],
    note: null,
  },
  {
    name: "Studio",
    price: "£79",
    period: "/month",
    highlight: false,
    features: [
      "Everything in Founder, for teams",
      "5 seats included, +£10 per extra seat",
      "Roles and collaboration",
      "Priority support",
    ],
    note: null,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <SectionLabel>Pricing that respects you</SectionLabel>
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Three plans. Nothing gated.
          </h2>
        </Reveal>
        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={0.05 + i * 0.1} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-2xl bg-white p-8 ${
                  tier.highlight
                    ? "border-2 border-navy shadow-card-lg"
                    : "border border-line shadow-card"
                }`}
              >
                {tier.highlight && (
                  <span className="absolute -top-3.5 left-8 rounded-full bg-lime px-3 py-1 text-xs font-bold tracking-wide text-navy">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-bold text-navy">{tier.name}</h3>
                <p className="mt-3 flex items-baseline gap-1">
                  <span className="text-5xl font-bold tracking-tight text-navy">{tier.price}</span>
                  {tier.period && <span className="text-base text-mist">{tier.period}</span>}
                </p>
                <ul className="mt-7 flex flex-col gap-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug text-navy/90">
                      <Check />
                      {feature}
                    </li>
                  ))}
                </ul>
                {tier.note && <p className="mt-5 text-sm text-mist italic">{tier.note}</p>}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center gap-6 text-center">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-5 py-2.5 text-[15px] font-medium text-navy shadow-card">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime brightness-95" />
              The first 100 customers lock <strong className="font-bold">£19/month — for life.</strong>
            </p>
            <CtaButton />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
