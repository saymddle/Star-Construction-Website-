export default function Section({
  children,
  className = "",
  id,
  fullHeight = true,
}) {
  return (
    <section
      id={id}
      className={`py-section ${fullHeight ? "min-h-screen" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
