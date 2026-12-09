import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Euro,
  FileCheck2,
  Info,
  Plane,
  ShieldPlus,
  Ticket,
  UserCheck,
} from "lucide-react";
import { SCHENGEN_VISA_FEE_EUR, formatEUR, getCategoryConfig } from "../data";

const CARD_SHADOW =
  "shadow-[0_1px_2px_rgba(20,32,107,0.04),0_8px_26px_rgba(20,32,107,0.06)]";

export default function RightSidebar({
  category = "student",
  duration,
  onStartApplication,
  onOpenTrack,
  officialFee = SCHENGEN_VISA_FEE_EUR,
  processingEstimate = "~15 Working Days",
  minInsuranceEur = 30000,
}) {
  const activeCategory = getCategoryConfig(category);

  const keyRows = [
    {
      icon: Ticket,
      label: "Visa Type",
      value: "Tourist (Type C)",
    },
    {
      icon: UserCheck,
      label: "Applicant Profile",
      value: activeCategory.label,
    },
    {
      icon: CalendarDays,
      label: "Tour Duration",
      value: `${duration} Days (15–90 Options)`,
    },
    {
      icon: Clock3,
      label: "Processing Time",
      value: processingEstimate,
    },
    {
      icon: Euro,
      label: "Official Schengen Fee",
      value: `${formatEUR(officialFee)} per applicant`,
    },
    {
      icon: ShieldPlus,
      label: "Insurance Cover",
      value: `Min. ${formatEUR(minInsuranceEur)} Schengen`,
    },
  ];

  return (
    <aside
      className="space-y-[18px] lg:sticky lg:top-[150px]"
      aria-label="France Tourist Visa Summary"
    >
      {/* Card 1: Planning a Trip to France? (#EEF3FD matching Tripgation) */}
      <div
        className={`rounded-2xl border border-[#DAE4FB] bg-[#EEF3FD] p-[22px] text-center ${CARD_SHADOW}`}
      >
        <div className="flex items-center justify-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFE1E7] text-[#FF2045]">
            <FileCheck2 size={16} />
          </span>
          <h3 className="font-display text-[16px] font-extrabold text-[#14206B]">
            Planning a Trip to France?
          </h3>
        </div>
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#5C6488]">
          Smooth France Tourist Visa support for Students, Employees, and
          Self-Employed residents in Cyprus.
        </p>
        <button
          type="button"
          onClick={onStartApplication}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-[11px] bg-[#FF2045] px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#D10F34]"
        >
          Apply Now
          <ArrowRight size={15} />
        </button>
      </div>

      {/* Card 2: Key Information (White Card with Blue Circle Icon & Row Icons) */}
      <div
        className={`rounded-2xl border border-[#E2E7F4] bg-white p-[22px] ${CARD_SHADOW}`}
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F52D9] text-white">
            <Info size={15} />
          </span>
          <h3 className="font-display text-[16px] font-extrabold text-[#17307E]">
            Key Information
          </h3>
        </div>

        <dl className="mt-3.5 divide-y divide-[#EEF2FA] text-[12.5px]">
          {keyRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 py-2.5 last:pb-0"
            >
              <dt className="flex items-center gap-2 text-[#5C6488]">
                <row.icon size={13.5} className="shrink-0 text-[#1F52D9]" />
                <span>{row.label}</span>
              </dt>
              <dd className="text-right font-bold tabular-nums text-[#14206B]">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Card 3: Start Your France Journey with Confidence (#FFF1F3 matching Tripgation) */}
      <div
        className={`rounded-2xl border border-[#FFD4DC] bg-[#FFF1F3] p-[22px] text-center ${CARD_SHADOW}`}
      >
        <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#FF2045] text-white shadow-sm">
          <Plane size={17} />
        </span>
        <h3 className="mt-3 font-display text-[15.5px] font-extrabold leading-snug text-[#B80B2C]">
          Start Your France Journey with Confidence
        </h3>
        <p className="mt-2 text-[12.5px] leading-relaxed text-[#5C6488]">
          Let our visa experts handle your documentation while you look forward
          to your trip to France.
        </p>
        <button
          type="button"
          onClick={onStartApplication}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-[11px] bg-[#FF2045] px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#D10F34]"
        >
          Start Application
          <ArrowRight size={15} />
        </button>
        <button
          type="button"
          onClick={onOpenTrack}
          className="mt-2.5 w-full text-center text-[11.5px] font-semibold text-[#1F52D9] hover:underline"
        >
          Track Existing Application
        </button>
      </div>
    </aside>
  );
}
