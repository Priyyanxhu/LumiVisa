import {
  ArrowRight,
  Check,
  ClipboardList,
  CreditCard,
  FileText,
  Globe,
  Headphones,
  HelpCircle,
  Link2,
  ListChecks,
  Plane,
  Search,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { formatEUR } from "../data";

const WHO_FOR = [
  "University & college students enrolled in Cyprus planning a France tour",
  "International students holding a valid Cyprus Student Residence Permit / ARC",
  "Students traveling during semester breaks, winter/summer holidays, or approved leave",
  "Student travelers visiting Paris, Nice, Lyon & French regions for sightseeing",
  "Tourists traveling strictly for leisure and tourism (Schengen Type C)",
];

const WHY_TRIPGATION = [
  "100% dedicated to France Student Tour (Schengen Type C) visas",
  "Student-specific document verification tailored to Cyprus university rules",
  "Dynamic 15 / 30 / 60 / 90-day tour itinerary & €30,000 insurance guidance",
  "Transparent EUR fee breakdown with zero hidden agency charges",
  "Pre-submission audit to prevent VFS Nicosia delays or rejections",
  "Live reference tracking from dossier review to passport collection",
];

const CARD_SHADOW =
  "shadow-[0_1px_2px_rgba(20,32,107,0.04),0_8px_26px_rgba(20,32,107,0.06)]";

export default function OverviewSection({
  onSelectPage,
  onOpenTrack,
  processingEstimate = "~15 Working Days",
  minInsuranceEur = 30000,
}) {
  const featureTiles = [
    { icon: ShieldCheck, label: "Student Tour Guidance" },
    { icon: FileText, label: "Complete Document Support" },
    { icon: Plane, label: "15–90 Days Tour Options" },
    { icon: Headphones, label: `Cyprus Desk · ${processingEstimate}` },
  ];

  const relatedCards = [
    {
      id: "documents",
      title: "Document Checklist",
      desc: "View required student & tour docs",
      icon: ClipboardList,
    },
    {
      id: "process",
      title: "Application Process",
      desc: "Step-by-step guide",
      icon: ListChecks,
    },
    {
      id: "fees",
      title: "Visa Fees",
      desc: "Latest EUR fee details",
      icon: CreditCard,
    },
    {
      id: "application",
      title: "Apply Online",
      desc: "Student tour form & checkout",
      icon: FileText,
    },
    {
      id: "faqs",
      title: "FAQ",
      desc: "Common student questions",
      icon: HelpCircle,
    },
    {
      id: "track",
      title: "Track Application",
      desc: "Live VFS status lookup",
      icon: Search,
    },
  ];

  return (
    <section id="overview" className="space-y-[22px]">
      <SectionHeader
        eyebrow="France Student Tour Visa"
        title="Overview"
        subtitle="Discover the key information about the France Student Tour Visa (Schengen Short-Stay Type C) for university and college students in Cyprus — eligibility, tour stay options, student document checklist, and guided filing."
      />

      {/* About France Card matching Tripgation 300px Discover France + 4 Feature Tiles */}
      <div
        className={`overflow-hidden rounded-2xl border border-[#E2E7F4] bg-white p-5 sm:p-[26px] ${CARD_SHADOW}`}
      >
        <div className="grid gap-6 md:grid-cols-[270px_1fr]">
          <div className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[14px] bg-gradient-to-br from-[#0B1650] via-[#14206B] to-[#1C37A0] p-6 text-white">
            <p className="font-script text-[30px] font-bold leading-[1.05] text-white/95">
              Discover
              <br />
              France
            </p>
            <div className="relative z-10 mt-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold">
                <ShieldCheck size={12} />
                Student Tour · Type C
              </span>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 180 120"
              className="pointer-events-none absolute -bottom-2 right-0 h-32 w-44 opacity-15"
              fill="currentColor"
            >
              <path d="M84 10h12l16 110H68L84 10zm-26 90h64v20H58v-20z" />
            </svg>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1F52D9] text-white">
                  <Globe size={17} />
                </span>
                <h3 className="font-display text-[18px] font-extrabold text-[#17307E]">
                  About France
                </h3>
              </div>
              <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#5C6488]">
                France is one of Europe&apos;s top tourist destinations for
                students. Tripgation supports students enrolled in Cyprus
                colleges and universities with end-to-end Schengen Short-Stay
                (Type C) tourist visa preparation — ensuring your enrollment
                letters, sponsor/bank statements, France hotel bookings, and{" "}
                {formatEUR(minInsuranceEur)} medical cover meet French Consulate
                standards.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {featureTiles.map((tile) => (
                <div
                  key={tile.label}
                  className="flex flex-col items-center justify-center rounded-xl border border-[#E2E7F4] bg-[#F6F9FF] px-2.5 py-3.5 text-center"
                >
                  <tile.icon size={18} className="text-[#1F52D9]" />
                  <p className="mt-2 text-[11.5px] font-bold leading-snug text-[#14206B]">
                    {tile.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Who is this visa for? + Why Choose Tripgation? */}
      <div className="grid gap-[22px] md:grid-cols-2">
        <div
          className={`rounded-2xl border border-[#E2E7F4] bg-white p-6 ${CARD_SHADOW}`}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1F52D9] text-white">
              <Users size={16} />
            </span>
            <h3 className="font-display text-[17px] font-extrabold text-[#17307E]">
              Who is this visa for?
            </h3>
          </div>
          <p className="mt-3 text-[13px] text-[#5C6488]">
            The France Student Tour Visa is exclusively for Cyprus students who
            wish to:
          </p>
          <ul className="mt-3 space-y-2.5">
            {WHO_FOR.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#1A2340]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white">
                  <Check size={11} strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`rounded-2xl border border-[#E2E7F4] bg-white p-6 ${CARD_SHADOW}`}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1F52D9] text-white">
              <Star size={16} />
            </span>
            <h3 className="font-display text-[17px] font-extrabold text-[#17307E]">
              Why Choose Tripgation?
            </h3>
          </div>
          <ul className="mt-4 space-y-2.5">
            {WHY_TRIPGATION.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#1A2340]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white">
                  <Check size={11} strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Related Information Panel (#F6F9FF matching Tripgation) */}
      <div className="rounded-2xl border border-[#E2E7F4] bg-[#F6F9FF] p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1F52D9] text-white">
            <Link2 size={16} />
          </span>
          <div>
            <h3 className="font-display text-[17px] font-extrabold text-[#17307E]">
              Related Information
            </h3>
            <p className="text-[12.5px] text-[#5C6488]">
              Explore more about the France Student Tour Visa.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() =>
                card.id === "track" ? onOpenTrack() : onSelectPage(card.id)
              }
              className="group flex flex-col justify-between rounded-xl border border-[#E2E7F4] bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#1F52D9] hover:shadow-md"
            >
              <div>
                <card.icon
                  size={18}
                  className="text-[#1F52D9] transition group-hover:text-[#FF2045]"
                />
                <p className="mt-2.5 flex items-center justify-between gap-2 text-[13.5px] font-extrabold leading-snug text-[#14206B]">
                  <span>{card.title}</span>
                  <span className="text-[#1F52D9] transition group-hover:translate-x-0.5">
                    →
                  </span>
                </p>
                <p className="mt-1 text-[12px] leading-snug text-[#5C6488]">
                  {card.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Need Help Banner (#FFF1F3 matching Tripgation) */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#FFD4DC] bg-[#FFF1F3] p-5 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-start gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFE1E7] text-[#FF2045]">
            <Headphones size={18} />
          </span>
          <div>
            <h3 className="font-display text-[16px] font-extrabold text-[#14206B]">
              Need Help with Your France Student Tour Visa?
            </h3>
            <p className="mt-1 text-[12.5px] text-[#5C6488]">
              Start your guided Cyprus-to-France student tour application or
              check your document readiness in minutes.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onSelectPage("application")}
            className="inline-flex items-center gap-1.5 rounded-[11px] bg-[#FF2045] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#D10F34]"
          >
            Apply Now
            <ArrowRight size={14} />
          </button>
          <button
            type="button"
            onClick={onOpenTrack}
            className="rounded-[11px] border border-[#E2E7F4] bg-white px-4 py-2.5 text-[13px] font-bold text-[#14206B] transition hover:bg-slate-50"
          >
            Track Application
          </button>
        </div>
      </div>
    </section>
  );
}
