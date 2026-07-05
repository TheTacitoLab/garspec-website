export default function CtaButton({
  children = "Get early access",
  className = "",
}: {
  children?: string;
  className?: string;
}) {
  return (
    <a
      href="#early-access"
      className={`inline-flex items-center justify-center rounded-full bg-lime px-7 py-3.5 text-base font-semibold text-navy transition-colors duration-200 hover:bg-lime-deep ${className}`}
    >
      {children}
    </a>
  );
}
