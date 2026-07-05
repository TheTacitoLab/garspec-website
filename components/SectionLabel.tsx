export default function SectionLabel({
  children,
  dark = false,
}: {
  children: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`mb-4 flex items-center gap-2.5 text-sm font-semibold tracking-widest uppercase ${
        dark ? "text-lime" : "text-mist"
      }`}
    >
      <span aria-hidden="true" className="h-px w-6 bg-lime brightness-90" />
      {children}
    </p>
  );
}
