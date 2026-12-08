export default function SectionHeader({ eyebrow, title, subtitle, right }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FF2045]">
          {eyebrow}
        </p>
        <h2 className="mt-1.5 text-balance font-display text-[26px] font-extrabold leading-tight tracking-tight text-[#14206B] sm:text-[34px]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[#5C6488]">
            {subtitle}
          </p>
        )}
      </div>
      {right}
    </div>
  );
}
