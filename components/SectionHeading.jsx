export default function SectionHeading({ eyebrow, title, body, align = "left" }) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignment}`}>
      <span className="text-xs font-bold uppercase tracking-[0.24em] text-primary">
        {eyebrow}
      </span>
      <h2 className="font-heading text-[clamp(2.5rem,5vw,5rem)] font-bold leading-[0.95] tracking-brutal text-textPrimary">
        {title}
      </h2>
      {body ? (
        <p className="max-w-2xl font-body text-body text-textSecondary">{body}</p>
      ) : null}
    </div>
  );
}
