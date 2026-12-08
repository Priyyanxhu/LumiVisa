import { ArrowRight, HelpCircle, Mail, MapPin, ShieldCheck } from "lucide-react";

export default function Footer({
  onSelectPage,
  onOpenTrack,
  onOpenApply,
  onOpenSupport,
  supportEmail = "france-desk@tripgation.com",
}) {
  return (
    <>
      {/* Pre-Footer Dark Navy CTA Banner */}
      <section className="bg-gradient-to-r from-[#0A1633] via-[#0E2154] to-[#0A1633] py-12 text-white">
        <div className="flex w-full flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue-300">
              Your Journey · Our Expertise
            </p>
            <h2 className="mt-1.5 font-display text-[24px] font-extrabold tracking-tight sm:text-[28px]">
              Ready for Your France Tourist Visa?
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                "France Schengen Type C Only",
                "Cyprus Applicant Verification",
                "15–90 Days Stay Options",
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90"
                >
                  <ShieldCheck size={12} className="text-emerald-400" />
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenApply}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#EF1F3A] px-6 py-3.5 text-[14px] font-bold text-white shadow-lg transition hover:bg-[#D91630]"
          >
            Start Your France Journey
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Dark Navy Footer */}
      <footer className="bg-[#081430] text-white/80">
        <div className="w-full px-4 py-10 sm:px-6">
          <div className="grid gap-8 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <div className="inline-flex flex-col rounded-xl bg-white px-3.5 py-1.5 shadow-sm">
                <span className="flex items-baseline font-display text-[20px] font-extrabold leading-none tracking-tight">
                  <span className="text-[#0F2454]">Trip</span>
                  <span className="text-[#EF1F3A]">gation</span>
                  <span className="ml-0.5 text-[9px] font-bold text-[#0F2454]">
                    ®
                  </span>
                </span>
                <span className="mt-0.5 text-[8.5px] italic font-medium text-slate-500">
                  Experience the excitement....!!
                </span>
              </div>
              <p className="mt-3 max-w-sm text-[12.5px] leading-relaxed text-white/70">
                Dedicated France Tourist Visa (Schengen Short-Stay Type C)
                application portal for residents and students in Cyprus.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                <button
                  type="button"
                  onClick={onOpenSupport}
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-semibold text-white/85 transition hover:bg-white/15"
                >
                  24×7 Support
                </button>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-semibold text-white/85">
                  <MapPin size={11} className="text-[#EF1F3A]" />
                  Nicosia · Limassol · Larnaca · Paphos
                </span>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/50">
                France Tourist Visa
              </p>
              <ul className="mt-3 space-y-2 text-[12.5px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectPage("overview")}
                    className="transition hover:text-white"
                  >
                    Overview
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectPage("documents")}
                    className="transition hover:text-white"
                  >
                    Document Checklist
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectPage("process")}
                    className="transition hover:text-white"
                  >
                    Application Process
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectPage("fees")}
                    className="transition hover:text-white"
                  >
                    Visa Fees &amp; Stay Durations
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/50">
                Portal Actions
              </p>
              <ul className="mt-3 space-y-2 text-[12.5px]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenApply}
                    className="font-semibold text-[#FF6B7F] transition hover:text-white"
                  >
                    Apply for France Visa
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenTrack}
                    className="transition hover:text-white"
                  >
                    Track Application Status
                  </button>
                </li>
                <li className="flex items-center gap-1.5 pt-1 text-white/60">
                  <Mail size={13} />
                  {supportEmail}
                </li>
                <li className="pt-1 lg:hidden">
                  <button
                    type="button"
                    onClick={onOpenSupport}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#EF1F3A] px-3.5 py-1.5 text-[11.5px] font-bold text-white shadow-sm transition hover:bg-[#D91630]"
                  >
                    <HelpCircle size={13} />
                    Need Expert Help?
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 pb-10 text-[11.5px] text-white/50 sm:flex-row sm:items-center sm:pb-8 lg:pr-44">
            <p>
              © {new Date().getFullYear()} Tripgation France Tourist Visa Portal.
              All rights reserved.
            </p>
            <p>Schengen Short-Stay Type C · Tourism &amp; Leisure Only</p>
          </div>
        </div>
      </footer>

      {/* Persistent Floating Bottom-Right Help Pill on Desktop (lg+ avoids overlapping single-column content) */}
      <button
        type="button"
        onClick={onOpenSupport}
        className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full bg-[#EF1F3A] px-4 py-2.5 text-[12.5px] font-bold text-white shadow-xl transition hover:bg-[#D91630] lg:inline-flex"
      >
        <HelpCircle size={15} />
        Need Expert Help?
      </button>
    </>
  );
}
