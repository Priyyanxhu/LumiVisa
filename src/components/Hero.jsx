import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Euro,
  MapPin,
  Plane,
  ShieldPlus,
  Ticket,
} from "lucide-react";
import { APPLICANT_CATEGORIES, SCHENGEN_VISA_FEE_EUR, formatEUR } from "../data";

export default function Hero({
  category,
  onCategoryChange,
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
      icon: MapPin,
      label: "APPLYING FROM",
      value: "Cyprus Residents",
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
      className="relative overflow-hidden bg-gradient-to-br from-[#0A1E6E] via-[#113196] to-[#1640B8] text-white"
    >
      {/* Subtle Paris / City Skyline Silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 220"
        className="pointer-events-none absolute bottom-0 right-0 h-52 w-[560px] opacity-[0.09]"
        fill="currentColor"
      >
        <path d="M0 220V140h32v80h18V110h42v110h14V70h38v150h20V125h30v95h22V40l14-35 14 35v180h24V95h44v125h18V60h36v160h22V115h42v105h18V80h46v140h18V130h42v90H0z" />
      </svg>

      <div className="relative w-full px-4 pb-5 pt-4 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-blue-100/80"
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="transition hover:text-white"
          >
            Home
          </button>
          <ChevronRight size={12} className="text-blue-200/60" />
          <span>Schengen Visa</span>
          <ChevronRight size={12} className="text-blue-200/60" />
          <span>France</span>
          <ChevronRight size={12} className="text-blue-200/60" />
          <span className="font-semibold text-white">Tourist Visa</span>
        </nav>

        {/* Main Hero Row */}
        <div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white p-1.5 shadow-lg ring-4 ring-white/15 sm:h-16 sm:w-16">
              <img
                src="/flags/fr.svg"
                alt="France flag"
                className="h-full w-full rounded-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <h1 className="font-display text-[1.75rem] font-extrabold leading-tight tracking-tight text-white sm:text-[2.15rem]">
                France Tourist Visa
              </h1>
              <p className="mt-0.5 text-[13.5px] font-semibold text-blue-100 sm:text-[14.5px]">
                Complete Schengen Short-Stay (Type C) Guide &amp; Guided
                Application from Cyprus
              </p>
              <p className="mt-1.5 max-w-3xl text-[12.5px] leading-relaxed text-blue-100/85">
                Plan your France tourist trip with confidence. Get latest
                Schengen Short-Stay requirements, dynamic Cyprus document
                checklist, 15–90 day stay options, and guided filing.
              </p>
            </div>
          </div>

          <div className="hidden shrink-0 pr-4 text-center lg:block">
            <p className="font-script text-[26px] font-bold leading-[1.02] text-white/95">
              Explore France
              <br />
              More Possibilities
            </p>
            <div className="mx-auto mt-1 h-1.5 w-28 rounded-full bg-[#EF1F3A]" />
          </div>
        </div>

        {/* 6 Snapshot Metadata Chips + Right Badge in One Row */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 xl:flex-nowrap">
            {chips.map((chip) => (
              <div key={chip.label} className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white">
                  <chip.icon size={14} />
                </span>
                <div className="leading-tight">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.08em] text-blue-200/80">
                    {chip.label}
                  </p>
                  <p className="mt-0.5 whitespace-nowrap text-[12px] font-bold tabular-nums text-white">
                    {chip.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[#0F2454] shadow-md">
            <Plane size={14} className="text-[#1745C8]" />
            <span className="text-[11px] font-extrabold leading-tight">
              Your Journey
              <span className="block font-semibold text-slate-500">
                Our Expertise
              </span>
            </span>
          </div>
        </div>

        {/* Bottom Applicant Status Bar */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/15 pt-3">
          <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.1em] text-blue-200/90">
            APPLICANT STATUS:
          </span>
          {APPLICANT_CATEGORIES.map((item) => {
            const active = category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onCategoryChange(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold transition ${
                  active
                    ? "bg-[#EF1F3A] text-white shadow-sm"
                    : "border border-white/25 bg-white/10 text-white/90 hover:bg-white/20"
                }`}
              >
                {active && <CheckCircle2 size={11.5} />}
                {item.label}
              </button>
            );
          })}
          <span className="ml-auto hidden text-[11px] font-medium text-blue-100/80 sm:inline">
            Tourism &amp; Leisure Only · Schengen Type C
          </span>
        </div>
      </div>
    </section>
  );
}
