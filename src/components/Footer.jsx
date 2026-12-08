import {
  ArrowRight,
  FileCheck2,
  Headphones,
  HelpCircle,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";

export default function Footer({
  onSelectPage,
  onOpenTrack,
  onOpenApply,
  onOpenSupport,
  supportEmail = "france-desk@tripgation.com",
}) {
  return (
    <>
      {/* Pre-Footer Slim Navy Band matching Tripgation .vg-footband */}
      <section
        className="w-full py-5 text-white"
        style={{
          background: "linear-gradient(120deg, #0b1650, #14206b)",
        }}
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5">
          <div className="flex flex-wrap items-center gap-6">
            <p className="font-script text-[24px] font-bold leading-none text-white">
              Your Journey. Our Expertise.
            </p>
            <div className="flex flex-wrap items-center gap-5 text-[12px] font-medium text-blue-100/90">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-blue-300" />
                France Student Tour (Type C)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 size={14} className="text-blue-300" />
                Cyprus Student Verification
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Headphones size={14} className="text-blue-300" />
                15–90 Days Tour Options
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenApply}
            className="inline-flex shrink-0 items-center gap-2 rounded-[11px] bg-[#FF2045] px-5 py-2.5 text-[13px] font-bold text-white shadow-md transition hover:bg-[#D10F34]"
          >
            Start Your France Journey
            <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* Dark Navy Footer (#0A1A3F matching Tripgation .site-footer with 1200px container) */}
      <footer className="w-full bg-[#0A1A3F] text-[#C9CBE6]">
        <div className="mx-auto w-full max-w-[1200px] px-6 pb-8 pt-12">
          <div className="grid gap-8 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <div className="inline-flex flex-col rounded-xl bg-white px-4 py-1.5 shadow-sm">
                <span className="flex items-baseline font-display text-[20px] font-extrabold leading-none tracking-tight">
                  <span className="text-[#14206B]">Trip</span>
                  <span className="text-[#FF2045]">gation</span>
                  <span className="ml-0.5 text-[9px] font-bold text-[#14206B]">
                    ®
                  </span>
                </span>
                <span className="mt-0.5 text-[8.5px] italic font-medium text-slate-500">
                  Experience the excitement....!!
                </span>
              </div>
              <p className="mt-3.5 max-w-sm text-[13px] leading-relaxed text-[#C9CBE6]/80">
                Dedicated France Student Tour Visa (Schengen Short-Stay Type C)
                application portal exclusively for university and college
                students in Cyprus.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-[11.5px]">
                <button
                  type="button"
                  onClick={onOpenSupport}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-semibold text-white/90 transition hover:border-[#F5A623]/60 hover:text-[#F5A623]"
                >
                  24×7 Support
                </button>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-semibold text-white/90">
                  <MapPin size={11.5} className="text-[#FF2045]" />
                  Nicosia · Limassol · Larnaca · Paphos
                </span>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-white">
                France Student Tour Visa
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[13px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectPage("overview")}
                    className="transition hover:text-[#F5A623]"
                  >
                    Overview
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectPage("documents")}
                    className="transition hover:text-[#F5A623]"
                  >
                    Student Document Checklist
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectPage("process")}
                    className="transition hover:text-[#F5A623]"
                  >
                    Application Process
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectPage("fees")}
                    className="transition hover:text-[#F5A623]"
                  >
                    Visa Fees &amp; Tour Durations
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-white">
                Portal Actions
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[13px]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenApply}
                    className="font-semibold text-[#FF6B85] transition hover:text-white"
                  >
                    Apply for Student Tour Visa
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTrack}
                    className="transition hover:text-[#F5A623]"
                  >
                    Track Application Status
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectPage("faqs")}
                    className="transition hover:text-[#F5A623]"
                  >
                    Student Visa FAQ
                  </button>
                </li>
                <li className="flex items-center gap-1.5 pt-1 text-[#8F92BD]">
                  <Mail size={13} />
                  {supportEmail}
                </li>
                <li className="pt-1 lg:hidden">
                  <button
                    type="button"
                    onClick={onOpenSupport}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FF2045] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#D10F34]"
                  >
                    <HelpCircle size={13} />
                    Need Expert Help?
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 pb-8 text-[12px] text-[#8F92BD] sm:flex-row sm:items-center lg:pr-44">
            <p>
              © {new Date().getFullYear()} Tripgation France Student Tour Visa
              Portal. All rights reserved.
            </p>
            <p>Schengen Short-Stay Type C · Cyprus Student Tourism Only</p>
          </div>
        </div>
      </footer>

      {/* Persistent Floating Bottom-Right Help Pill matching Tripgation */}
      <button
        type="button"
        onClick={onOpenSupport}
        style={{
          background: "linear-gradient(90deg, #14206B 0%, #9E123B 55%, #FF2045 100%)",
        }}
        className="fixed bottom-4 right-4 z-40 hidden items-center gap-2 rounded-full px-4 py-2.5 text-[12px] font-bold text-white shadow-xl transition hover:brightness-110 lg:inline-flex"
      >
        <HelpCircle size={15} />
        Need Expert Help?
      </button>
    </>
  );
}
