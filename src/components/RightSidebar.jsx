import { ArrowRight, FileCheck2, Info, Plane } from "lucide-react";
import { SCHENGEN_VISA_FEE_EUR, formatEUR, getCategoryConfig } from "../data";

export default function RightSidebar({
  category,
  duration,
  onStartApplication,
  onOpenTrack,
  officialFee = SCHENGEN_VISA_FEE_EUR,
  processingEstimate = "~15 Working Days",
  minInsuranceEur = 30000,
}) {
  const categoryConfig = getCategoryConfig(category);

  return (
    <aside className="space-y-3.5" aria-label="France Tourist Visa Summary">
      {/* Card 1: Planning a Trip to France? (Cool Ice-Blue Card) */}
      <div className="rounded-2xl border border-[#DCE5F5] bg-[#EEF3FB] p-4 text-center shadow-sm">
        <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#FDE8EC] text-[#EF1F3A]">
          <FileCheck2 size={18} />
        </span>
        <h3 className="mt-2.5 font-display text-[16px] font-extrabold text-[#0F2454]">
          Planning a Trip to France?
        </h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#475569]">
          Let us help you with a smooth France Tourist Visa process and a
          hassle-free Schengen application from Cyprus.
        </p>
        <button
          type="button"
          onClick={onStartApplication}
          className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EF1F3A] px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#D91630]"
        >
          Apply Now
          <ArrowRight size={15} />
        </button>
      </div>

      {/* Card 2: Key Information (White Hairline Table Card) */}
      <div className="rounded-2xl border border-[#E3E8F2] bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1745C8] text-white">
            <Info size={14} />
          </span>
          <h3 className="font-display text-[15.5px] font-extrabold text-[#0F2454]">
            Key Information
          </h3>
        </div>

        <dl className="mt-3 divide-y divide-slate-100 text-[12px]">
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-[#5B667A]">Visa Type</dt>
            <dd className="text-right font-bold text-[#0F2454]">
              Tourist Visa (Type C)
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-[#5B667A]">Applying From</dt>
            <dd className="text-right font-bold text-[#0F2454]">
              Cyprus ({categoryConfig.label})
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-[#5B667A]">Stay Duration</dt>
            <dd className="text-right font-bold tabular-nums text-[#0F2454]">
              {duration} Days (15–90 Options)
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-[#5B667A]">Processing Time</dt>
            <dd className="text-right font-bold text-[#0F2454]">
              {processingEstimate}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-[#5B667A]">Official Schengen Fee</dt>
            <dd className="text-right font-bold tabular-nums text-[#0F2454]">
              {formatEUR(officialFee)} per applicant
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 pt-2">
            <dt className="text-[#5B667A]">Insurance Cover</dt>
            <dd className="text-right font-bold tabular-nums text-[#0F2454]">
              Min. {formatEUR(minInsuranceEur)} Schengen
            </dd>
          </div>
        </dl>
      </div>

      {/* Card 3: Start Your France Journey with Confidence (Blush-Pink Card) */}
      <div className="rounded-2xl border border-[#FDE2E7] bg-[#FFF3F5] p-4 text-center shadow-sm">
        <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#EF1F3A] shadow-sm">
          <Plane size={17} />
        </span>
        <h3 className="mt-2.5 font-display text-[15.5px] font-extrabold text-[#0F2454]">
          Start Your France Journey with Confidence
        </h3>
        <p className="mt-1.5 text-[12px] leading-relaxed text-[#475569]">
          Guided Cyprus-to-France tourist visa document verification, itinerary
          review, and status tracking.
        </p>
        <button
          type="button"
          onClick={onStartApplication}
          className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EF1F3A] px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#D91630]"
        >
          Start Application
          <ArrowRight size={15} />
        </button>
        <button
          type="button"
          onClick={onOpenTrack}
          className="mt-2 w-full text-center text-[11.5px] font-semibold text-[#1745C8] hover:underline"
        >
          Track Existing Application
        </button>
      </div>
    </aside>
  );
}
