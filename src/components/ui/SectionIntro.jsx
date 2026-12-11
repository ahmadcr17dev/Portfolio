/**
 * Two-column section heading: kicker + title on the left, intro text on the right.
 * - split: column split on large screens, "5/7" or "6/6"
 * - className: gap and bottom-margin classes for the wrapper grid
 * - introWidth: max width of the intro paragraph, "max-w-xl" or "max-w-2xl"
 */
export function SectionIntro({
  kicker,
  title,
  intro,
  split = "5/7",
  className = "gap-8 lg:gap-12 mb-12 lg:mb-14",
  introWidth = "max-w-xl",
}) {
  const [left, right] = split === "5/7" ? ["lg:col-span-5", "lg:col-span-7"] : ["lg:col-span-6", "lg:col-span-6"];
  return (
    <div className={`grid lg:grid-cols-12 ${className}`}>
      <div className={`${left} reveal`}>
        <p className="section-kicker mb-4">{kicker}</p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-ink leading-tight">
          {title}
        </h2>
      </div>
      <div className={`${right} reveal`} data-delay="1">
        <p className={`text-lg text-muted leading-relaxed ${introWidth} mt-1 lg:mt-10`}>{intro}</p>
      </div>
    </div>
  );
}
