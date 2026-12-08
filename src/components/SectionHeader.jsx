export default function SectionHeader({ eyebrow, title, subtitle, right }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#EF1F3A]">
          {eyebrow}
        </p>
        <h2 className="mt-1.5 text-balance font-display text-[22px] font-extrabold tracking-tight text-[#0F2454] sm:text-[26px]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-[#5B667A]">
            {subtitle}
          </p>
        )}
      </div>
      {right}
    </div>
  );
}
