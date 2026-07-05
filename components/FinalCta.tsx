import Reveal from "./Reveal";
import EmailForm from "./EmailForm";

export default function FinalCta() {
  return (
    <section id="early-access" className="section-dark bg-navy">
      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 lg:py-36">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[3.25rem] lg:leading-[1.1]">
            Your factory has seen a thousand messy tech packs.
            <br className="hidden sm:block" />{" "}
            <span className="text-lime">Send them one that isn&rsquo;t.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-10">
            <EmailForm />
          </div>
          <p className="mt-6 text-sm text-white/60">
            Free for students · £29/month for everything · First 100 lock £19 for life
          </p>
        </Reveal>
      </div>
    </section>
  );
}
