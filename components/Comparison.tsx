import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const ROWS = [
  {
    label: "Everything included",
    legacy: "Grading, libraries & exports gated behind top tiers",
    garspec: "All features, every plan",
  },
  {
    label: "Pricing",
    legacy: "$35–$125 per user, per month",
    garspec: "£29/month flat",
  },
  {
    label: "Onboarding fees",
    legacy: "$100–$3,000",
    garspec: "None. It's self-serve — you'll be building in minutes",
  },
  {
    label: "Factory access",
    legacy: "Extra seats, extra cost",
    garspec: "Free, forever, by link",
  },
  {
    label: "Students",
    legacy: "Nothing",
    garspec: "Free",
  },
  {
    label: "Guarantee",
    legacy: "Conditional on paid onboarding",
    garspec: "30 days, no conditions",
  },
];

export default function Comparison() {
  return (
    <section id="comparison" className="section-dark bg-navy">
      <div className="mx-auto max-w-5xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <SectionLabel dark>The honest comparison</SectionLabel>
          <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            Everything the expensive tools gate. For £29 flat.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/70">
            The leading alternative charges per user, locks grading, material
            libraries and Excel export behind a $95/user/month tier, adds
            $100–$3,000 onboarding fees — and its money-back guarantee only
            applies if you pay for onboarding. We think that&rsquo;s the wrong way to
            treat small teams.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-white/10 bg-navy-soft">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <caption className="sr-only">
                Feature and pricing comparison between legacy tech pack tools and GarSpec
              </caption>
              <thead>
                <tr className="border-b border-white/10">
                  <th scope="col" className="px-5 py-4 sm:px-6" aria-label="Category" />
                  <th scope="col" className="px-5 py-4 text-sm font-semibold text-white/60 sm:px-6">
                    Legacy tools
                  </th>
                  <th scope="col" className="bg-white/5 px-5 py-4 text-sm font-semibold text-lime sm:px-6">
                    GarSpec
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, i) => (
                  <tr key={row.label} className={i < ROWS.length - 1 ? "border-b border-white/10" : ""}>
                    <th scope="row" className="px-5 py-4 text-sm font-semibold text-white sm:px-6 sm:text-base">
                      {row.label}
                    </th>
                    <td className="px-5 py-4 text-sm text-white/60 sm:px-6 sm:text-base">{row.legacy}</td>
                    <td className="bg-white/5 px-5 py-4 text-sm font-medium text-white sm:px-6 sm:text-base">
                      {row.garspec}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
