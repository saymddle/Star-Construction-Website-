export default function Button({
  as: Component = "a",
  children,
  className = "",
  variant = "primary",
  ...props
}) {
  const variants = {
    primary:
      "bg-primary text-background border-primary hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-glow",
    secondary:
      "bg-surface text-textPrimary border-textPrimary hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-lift",
    ghost:
      "bg-transparent text-textPrimary border-borderSubtle hover:-translate-y-0.5 hover:border-textPrimary",
  };

  return (
    <Component
      className={`inline-flex min-h-[44px] items-center justify-center border px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] transition-all duration-200 ease-editorial focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
