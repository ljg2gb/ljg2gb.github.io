export default function Link({ href, children, variant = "text", className = "", ...props }) {
  const styles = variant === "pill"
    ? "inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.25 text-[0.92rem] hover:border-clay hover:text-rust motion-safe:transition-[border-color,transform] motion-safe:hover:-translate-y-px"
    : "text-rust underline decoration-rust/45 underline-offset-2 hover:decoration-rust motion-safe:transition-colors";

  return (
    <a href={href} className={`${styles} ${className}`.trim()} {...props}>
      {children}
    </a>
  );
}
