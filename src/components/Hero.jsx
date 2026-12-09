import {
  CalendarDays,
  ChevronRight,
  Clock3,
  Euro,
  Globe2,
  Plane,
  ShieldPlus,
  Ticket,
} from "lucide-react";
import {
  APPLICANT_CATEGORIES,
  SCHENGEN_VISA_FEE_EUR,
  VISA_DURATIONS,
  formatEUR,
} from "../data";

export default function Hero({
  category = "student",
  onCategoryChange,
  duration = 15,
  onDurationChange,
  officialFee = SCHENGEN_VISA_FEE_EUR,
  processingEstimate = "~15 Working Days",
  minInsuranceEur = 30000,
}) {
  const chips = [
    {
      icon: Ticket,
      label: "VISA TYPE",
      value: "Tourist (Type C)",
    },
    {
      icon: Globe2,
      label: "FOR",
      value: "Students · Employees · Business",
    },
    {
      icon: CalendarDays,
      label: "STAY OPTIONS",
      value: "15 / 30 / 60 / 90 Days",
    },
    {
      icon: Clock3,
      label: "PROCESSING TIME",
      value: processingEstimate,
    },
    {
      icon: Euro,
      label: "VISA FEE",
      value: `${formatEUR(officialFee)} Official Fee`,
    },
    {
      icon: ShieldPlus,
      label: "INSURANCE",
      value: `Min. ${formatEUR(minInsuranceEur)}`,
    },
  ];

  return (
    <section
      id="overview-hero"
      className="relative overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(1200px 400px at 85% -10%, rgba(80,120,255,0.55), transparent 60%), linear-gradient(120deg, #0b1650 0%, #14206b 46%, #1c37a0 100%)",
      }}
    >
      {/* Right-side City Skyline Silhouette matching Tripgation */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 220"
        className="pointer-events-none absolute bottom-0 right-0 h-56 w-[52%] min-w-[360px] opacity-[0.14]"
        fill="currentColor"
      >
        <path d="M0 220V140h32v80h18V110h42v110h14V70h38v150h20V125h30v95h22V40l14-35 14 35v180h24V95h44v125h18V60h36v160h22V115h42v105h18V80h46v140h18V130h42v90H0z" />
      </svg>

      <div className="relative mx-auto w-full max-w-[1200px] px-5 pb-[30px] pt-[34px]">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-[12px] text-blue-100/80"
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="transition hover:text-white"
          >
            Home
          </button>
          <ChevronRight size={12} className="text-blue-200/60" />
          <span>Visa</span>
          <ChevronRight size={12} className="text-blue-200/60" />
          <span>France</span>
          <ChevronRight size={12} className="text-blue-200/60" />
          <span className="font-semibold text-white">Tourist Visa</span>
        </nav>

        {/* Main Hero Row */}
        <div className="mt-3.5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-[66px] w-[66px] shrink-0 items-center justify-center rounded-full bg-white p-1.5 shadow-lg ring-4 ring-white/15">
              <img
                src="/flags/fr.svg"
                alt="France flag"
                className="h-full w-full rounded-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <h1 className="font-display text-[30px] font-extrabold leading-tight tracking-tight text-white sm:text-[40px]">
                France Tourist Visa
              </h1>
              <p className="mt-1 text-[14px] font-semibold text-blue-100 sm:text-[15.5px]">
                Complete Schengen Short-Stay (Type C) Tourist Guide &amp;
                Document Checklist from Cyprus
              </p>
              <p className="mt-1.5 max-w-[620px] text-[13px] leading-relaxed text-blue-100/85">
                Plan your France journey with confidence. Dedicated visa support
                for Cyprus Students, Employees, and Self-Employed applicants with
                15–90 day tour options and complete document verification.
              </p>
            </div>
          </div>

          <div className="hidden shrink-0 pr-4 text-center lg:block">
            <p className="font-script text-[28px] font-bold leading-[1.02] text-white/95">
              Explore France
              <br />
              More Possibilities
            </p>
            <div className="mx-auto mt-1.5 h-1.5 w-28 rounded-full bg-[#FF2045]" />
          </div>
        </div>

        {/* 6 Snapshot Metadata Chips + Right Badge */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 xl:flex-nowrap">
            {chips.map((chip) => (
              <div key={chip.label} className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white">
                  <chip.icon size={15} />
                </span>
                <div className="leading-tight">
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-blue-200/80">
                    {chip.label}
                  </p>
                  <p className="mt-0.5 whitespace-nowrap text-[12.5px] font-bold tabular-nums text-white">
                    {chip.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[#14206B] shadow-md">
            <Plane size={15} className="text-[#1F52D9]" />
            <span className="text-[11px] font-extrabold leading-tight">
              Your Journey
              <span className="block font-semibold text-slate-500">
                Our Expertise
              </span>
            </span>
          </div>
        </div>

        {/* Bottom Profile & Stay Strip */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/15 pt-3.5">
          <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.1em] text-blue-200/90">
            APPLICANT PROFILE:
          </span>
          {APPLICANT_CATEGORIES.map((item) => {
            const active = category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onCategoryChange?.(item.id)}
                className={`rounded-full px-3.5 py-1 text-[11.5px] font-semibold transition ${
                  active
                    ? "bg-[#FF2045] text-white shadow-sm"
                    : "border border-white/25 bg-white/10 text-white/90 hover:bg-white/20"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <span className="mx-1 hidden h-4 w-px bg-white/20 sm:inline-block" />
          <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-blue-200/85">
            TOUR DURATION:
          </span>
          {VISA_DURATIONS.map((item) => {
            const active = Number(duration) === item.days;
            return (
              <button
                key={item.days}
                type="button"
                onClick={() => onDurationChange?.(item.days)}
                className={`rounded-full px-3 py-1 text-[11.5px] font-semibold tabular-nums transition ${
                  active
                    ? "bg-white text-[#14206B] shadow-sm"
                    : "border border-white/25 bg-white/10 text-white/90 hover:bg-white/20"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
