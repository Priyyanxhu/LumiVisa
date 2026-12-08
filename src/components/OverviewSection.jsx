import {
  ArrowRight,
  Check,
  ClipboardList,
  CreditCard,
  FileText,
  Globe,
  HelpCircle,
  ListChecks,
  Search,
  ShieldCheck,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { formatEUR } from "../data";

const WHO_FOR = [
  "University & college students enrolled in Cyprus planning tourism in France",
  "Full-time or part-time salaried employees residing in Cyprus",
  "Self-employed professionals & business owners registered in Cyprus",
  "Non-EU Cyprus residents (ARC / Yellow Slip / Pink Slip holders)",
  "Tourists traveling exclusively for leisure, sightseeing, or city breaks",
];

const WHY_TRIPGATION = [
  "100% dedicated to France Schengen Short-Stay (Type C) tourist visas",
  "Category-specific document verification tailored to Cyprus rules",
  "Dynamic 15 / 30 / 60 / 90-day itinerary & €30,000 insurance guidance",
  "Transparent EUR fee breakdown with zero hidden agency charges",
  "Pre-submission audit to prevent VFS Nicosia delays or rejections",
  "Live reference tracking from dossier review to passport collection",
];

export default function OverviewSection({
  onSelectPage,
  onOpenTrack,
  processingEstimate = "~15 Working Days",
  minInsuranceEur = 30000,
}) {
  const relatedCards = [
    {
      id: "documents",
      title: "Document Checklist",
      desc: "4-part Cyprus student, employee & financial checklist",
      icon: ClipboardList,
    },
    {
      id: "process",
      title: "Application Process",
      desc: "5-step timeline from registration to VFS Nicosia",
      icon: ListChecks,
    },
    {
      id: "fees",
      title: "Visa Fees",
      desc: "15 / 30 / 60 / 90 day EUR fee breakdown & payment options",
      icon: CreditCard,
    },
    {
      id: "application",
      title: "Application Form",
      desc: "Online Type C tourist visa form & checkout",
      icon: FileText,
    },
    {
      id: "faqs",
      title: "FAQ",
      desc: "Common Cyprus-to-France Schengen tourist questions",
      icon: HelpCircle,
    },
    {
      id: "track",
      title: "Track Application",
      desc: "Check live VFS & consulate status by reference ID",
      icon: Search,
    },
  ];

  return (
    <section id="overview" className="space-y-6">
      <SectionHeader
        eyebrow="France Tourist Visa"
        title="Overview"
        subtitle="Discover the key information about the France Tourist Visa (Schengen Short-Stay Type C) for residents and students in Cyprus — eligibility, stay duration options, required documents, and guided filing."
      />

      {/* About France Card */}
      <div className="overflow-hidden rounded-2xl border border-[#E3E8F2] bg-white p-4 shadow-sm sm:p-5">
        <div className="grid gap-5 md:grid-cols-[230px_1fr]">
          <div className="relative flex min-h-[205px] flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#0A1E6E] via-[#13349C] to-[#1640B8] p-5 text-white">
            <p className="font-script text-[28px] font-bold leading-none text-white/95">
              Discover
              <br />
              France
            </p>
            <div className="relative z-10 mt-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10.5px] font-semibold">
                <ShieldCheck size={12} />
                Schengen Type C
              </span>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 180 120"
              className="pointer-events-none absolute -bottom-2 right-0 h-28 w-40 opacity-15"
              fill="currentColor"
            >
              <path d="M84 10h12l16 110H68L84 10zm-26 90h64v20H58v-20z" />
            </svg>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1745C8] text-white">
                  <Globe size={16} />
                </span>
                <h3 className="font-display text-[17px] font-extrabold text-[#0F2454]">
                  About France
                </h3>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-[#5B667A]">
                France is one of Europe&apos;s premier tourist destinations.
                Tripgation supports students and non-EU residents applying from
                Cyprus with end-to-end Schengen Short-Stay (Type C) tourist visa
                preparation — ensuring your Cyprus residency proof, financial
                statements, hotel bookings, and {formatEUR(minInsuranceEur)} medical cover meet
                French Consulate standards.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                "Tourism & Leisure Only",
                "15–90 Days Stay",
                "Cyprus Audit",
                processingEstimate,
              ].map((tile) => (
                <div
                  key={tile}
                  className="rounded-xl border border-[#E3E8F2] bg-[#F1F5FD] px-3 py-2 text-center text-[11.5px] font-bold text-[#0F2454]"
                >
                  {tile}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Who is this visa for? + Why Choose Tripgation? */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E3E8F2] bg-white p-5 shadow-sm">
          <h3 className="font-display text-[16px] font-extrabold text-[#0F2454]">
            Who is this visa for?
          </h3>
          <ul className="mt-4 space-y-2.5">
            {WHO_FOR.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#475569]"
              >
                <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#189C56]">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#E3E8F2] bg-white p-5 shadow-sm">
          <h3 className="font-display text-[16px] font-extrabold text-[#0F2454]">
            Why Choose Tripgation?
          </h3>
          <ul className="mt-4 space-y-2.5">
            {WHY_TRIPGATION.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#475569]"
              >
                <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#189C56]">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Related Information (6 Quick-Access Cards matching Tripgation) */}
      <div>
        <h3 className="font-display text-[17px] font-extrabold text-[#0F2454]">
          Related Information
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {relatedCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() =>
                card.id === "track" ? onOpenTrack() : onSelectPage(card.id)
              }
              className="group flex items-start gap-3 rounded-2xl border border-[#E3E8F2] bg-white p-4 text-left shadow-sm transition hover:border-[#1745C8] hover:shadow-md"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FB] text-[#1745C8] transition group-hover:bg-[#1745C8] group-hover:text-white">
                <card.icon size={17} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center justify-between text-[13.5px] font-extrabold text-[#0F2454]">
                  {card.title}
                  <ArrowRight
                    size={13}
                    className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#EF1F3A]"
                  />
                </p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-[#5B667A]">
                  {card.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Width Blush CTA Banner */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#FDE2E7] bg-[#FFF3F5] p-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-[16px] font-extrabold text-[#0F2454]">
            Need Help with Your France Tourist Visa?
          </h3>
          <p className="mt-1 text-[12.5px] text-[#5B667A]">
            Start your guided Cyprus-to-France Schengen Type C application or
            check your document readiness in minutes.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onSelectPage("application")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#EF1F3A] px-4 py-2.5 text-[12.5px] font-bold text-white shadow-sm transition hover:bg-[#D91630]"
          >
            Apply Now
            <ArrowRight size={14} />
          </button>
          <button
            type="button"
            onClick={onOpenTrack}
            className="rounded-xl border border-[#E3E8F2] bg-white px-4 py-2.5 text-[12.5px] font-bold text-[#0F2454] transition hover:bg-slate-50"
          >
            Track Application
          </button>
        </div>
      </div>
    </section>
  );
}
