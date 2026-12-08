import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { FAQS, formatEUR } from "../data";

const EXTRA_FAQS = [
  ...FAQS,
  {
    q: "How much bank balance should I show for a 15 or 30-day trip to France?",
    a: "The French Consulate expects at least €65 per day if you hold confirmed prepaid hotel accommodation, or €120 per day if accommodation is not prepaid, supported by your last 3 months' Cyprus bank statements and a stamped bank balance certificate.",
  },
  {
    q: "Can I apply if my Cyprus student permit or ARC is due to expire soon?",
    a: "Your Cyprus residence permit (ARC, Pink Slip, or Yellow Slip) must remain valid for at least 3 months after your intended return date from France so you can legally re-enter Cyprus.",
  },
  {
    q: "Where do I submit my biometrics in Cyprus for a France Student Tour Visa?",
    a: "All Schengen Type C short-stay applications for France in Cyprus are lodged in person for biometric collection in Nicosia once your 4-part student document checklist and tour itinerary are complete.",
  },
];

export default function Faqs({
  onApply,
  onOpenTrack,
  officialFee = 90,
  processingEstimate = "~15 Working Days",
  minInsuranceEur = 30000,
}) {
  const [openIndex, setOpenIndex] = useState(0);

  const dynamicFaqs = EXTRA_FAQS.map((item, idx) => {
    if (idx === 1) {
      return {
        ...item,
        a: `The standard official Schengen Short-Stay (Type C) visa fee is ${formatEUR(officialFee)} per adult applicant. You can apply for 15, 30, 60, or 90 days depending on your itinerary and travel history, up to a maximum of 90 days within any 180-day period.`,
      };
    }
    if (idx === 2) {
      return {
        ...item,
        a: `Standard processing takes approximately ${processingEstimate} from the date of your biometrics submission. We recommend applying 4 to 6 weeks before your intended departure date from Cyprus.`,
      };
    }
    if (idx === 4) {
      return {
        q: `Is ${formatEUR(minInsuranceEur)} Schengen travel insurance mandatory?`,
        a: `Yes. Every Schengen Type C tourist visa applicant must hold travel medical insurance with a minimum coverage of ${formatEUR(minInsuranceEur)} covering emergency medical care, hospitalization, and repatriation across the entire Schengen Area for the full duration of the trip.`,
      };
    }
    return item;
  });

  return (
    <section id="faqs" className="space-y-6">
      <SectionHeader
        eyebrow="FAQ"
        title="France Student Tour Visa questions, answered"
        subtitle="Common questions for university and college students applying for a France Schengen Short-Stay (Type C) tour visa from Cyprus."
      />

      <div className="overflow-hidden rounded-2xl border border-[#E3E8F2] bg-white shadow-sm">
        {dynamicFaqs.map((faq, index) => {
          const open = openIndex === index;
          return (
            <div
              key={faq.q}
              className="border-b border-slate-100 last:border-b-0"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(open ? -1 : index)}
                aria-expanded={open}
                className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
              >
                <span
                  className={`text-[13.5px] font-bold leading-snug transition ${
                    open ? "text-[#EF1F3A]" : "text-[#0F2454]"
                  }`}
                >
                  {faq.q}
                </span>
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                    open
                      ? "border-[#FDE2E7] bg-[#FFF3F5] text-[#EF1F3A]"
                      : "border-[#E3E8F2] bg-[#F8FAFC] text-[#5B667A]"
                  }`}
                >
                  {open ? <Minus size={13} /> : <Plus size={13} />}
                </span>
              </button>
              {open && (
                <div className="animate-fade-in px-5 pb-4 pr-12 text-[13px] leading-relaxed text-[#5B667A]">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DCE5F5] bg-[#EEF3FB] p-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-[16px] font-extrabold text-[#14206B]">
            Ready to start your France Student Tour Visa application?
          </h3>
          <p className="mt-1 text-[12.5px] text-[#5C6488]">
            Proceed to the guided 3-step Schengen Type C student tour
            application form or track an existing submission.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onApply}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#EF1F3A] px-4 py-2.5 text-[12.5px] font-bold text-white shadow-sm transition hover:bg-[#D91630]"
          >
            Start Application
            <ArrowRight size={14} />
          </button>
          <button
            type="button"
            onClick={onOpenTrack}
            className="rounded-xl border border-[#E3E8F2] bg-white px-4 py-2.5 text-[12.5px] font-bold text-[#0F2454] transition hover:bg-slate-50"
          >
            Track Status
          </button>
        </div>
      </div>
    </section>
  );
}
