import { Check, Clock3 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { PROCESS_STEPS, formatEUR } from "../data";

export default function ProcessTimeline({
  processingEstimate = "~15 Working Days",
  minInsuranceEur = 30000,
}) {
  const steps = PROCESS_STEPS.map((step, index) => {
    if (index === 2) {
      return {
        ...step,
        title: `Travel Itinerary & ${formatEUR(minInsuranceEur)} Insurance Packaging`,
        desc: `Ensure your flight reservation, hotel bookings in France, day-by-day itinerary, and Schengen-compliant ${formatEUR(minInsuranceEur)} medical insurance match seamlessly.`,
      };
    }
    if (index === 4) {
      return {
        ...step,
        days: `Step 5 · ${processingEstimate}`,
        points: [
          `${processingEstimate} standard processing`,
          step.points[1],
        ],
      };
    }
    return step;
  });

  return (
    <section id="process" className="space-y-5">
      <SectionHeader
        eyebrow="Application Process"
        title="How your France Student Tour Visa is processed"
        subtitle="A clear 5-step workflow tailored exclusively for students in Cyprus touring France — from online registration to VFS Nicosia biometrics and passport collection."
        right={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E3E8F2] bg-white px-3.5 py-1.5 text-[11.5px] font-bold text-[#0F2454] shadow-sm">
            <Clock3 size={13} className="text-[#1745C8]" />
            {processingEstimate}
          </span>
        }
      />

      {/* 5-Step Horizontal Stepper Summary (Tripgation Application Process Style) */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="rounded-2xl border border-[#E3E8F2] bg-white p-3.5 shadow-sm"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1745C8] font-display text-[12px] font-extrabold text-white">
              {index + 1}
            </span>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-[#EF1F3A]">
              {step.days}
            </p>
            <p className="mt-0.5 text-[12px] font-bold leading-snug text-[#0F2454]">
              {step.title}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-[#E3E8F2] bg-white p-5 shadow-sm sm:p-6">
        <ol className="relative">
          <span className="absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-blue-200 via-slate-200 to-emerald-200" />
          {steps.map((step, index) => {
            const last = index === steps.length - 1;
            return (
              <li
                key={step.title}
                className={`relative flex gap-4 ${last ? "" : "pb-6"}`}
              >
                <span
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-display text-[12.5px] font-bold ring-4 ring-white ${
                    last
                      ? "border-[#189C56] bg-[#189C56] text-white"
                      : "border-[#DCE5F5] bg-[#EEF3FB] text-[#1745C8]"
                  }`}
                >
                  {last ? <Check size={17} strokeWidth={3} /> : index + 1}
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
                    <h3 className="text-[14px] font-extrabold leading-snug text-[#0F2454]">
                      {step.title}
                    </h3>
                    <span className="shrink-0 rounded-md border border-[#E3E8F2] bg-[#F8FAFC] px-2 py-0.5 text-[10.5px] font-semibold tabular-nums text-[#5B667A]">
                      {step.days}
                    </span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#5B667A]">
                    {step.desc}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1">
                    {step.points.map((point) => (
                      <span
                        key={point}
                        className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0F2454]"
                      >
                        <Check size={12} className="text-[#189C56]" />
                        {point}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
