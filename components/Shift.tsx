import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Shift() {
  return (
    <section id="idea" className="bg-cream">
      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 lg:py-32">
        <Reveal>
          <div className="flex justify-center">
            <SectionLabel>The idea</SectionLabel>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl lg:leading-[1.08]">
            Annotate the garment.
            <br />
            Everything else builds itself.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-mist">
            In GarSpec you don&rsquo;t fill in forms and hope they match the drawing.
            You work the way designers think — visually. Upload your design,
            then pin your specs directly onto it: this fabric here, this stitch
            here, this measurement here, this colour here, this label here.
            Every pin gets a reference code your factory understands. Your bill
            of materials assembles itself from your pins. Your export matches
            your canvas exactly.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-12 text-4xl font-bold tracking-tight text-navy sm:text-5xl lg:text-6xl">
            Point<span className="text-lime-deep">.</span> Pin
            <span className="text-lime-deep">.</span> Done
            <span className="text-lime-deep">.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
