import { useMemo, useState } from "react";
import {
  Briefcase,
  Building2,
  Check,
  Download,
  ExternalLink,
  GraduationCap,
  Info,
  Lightbulb,
  RotateCcw,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import {
  APPLICANT_CATEGORIES,
  VISA_DURATIONS,
  buildChecklistSections,
  getCategoryConfig,
} from "../data";

const CATEGORY_ICONS = {
  student: GraduationCap,
  employee: Briefcase,
  self_employed: Building2,
};

export default function DocumentChecklist({
  category = "student",
  onCategoryChange,
  duration,
  onDurationChange,
  checkedDocs,
  onToggleDoc,
  onResetDocs,
  onFillOnline,
  onDownloadForm,
  customDocs = {},
  optionalDocs = [],
  hiddenDocs = [],
  minInsuranceEur = 30000,
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [openTip, setOpenTip] = useState(null);

  const activeCategory = getCategoryConfig(category);

  const sections = useMemo(
    () =>
      buildChecklistSections(
        category,
        duration,
        customDocs,
        optionalDocs,
        hiddenDocs,
        minInsuranceEur
      ),
    [category, duration, customDocs, optionalDocs, hiddenDocs, minInsuranceEur]
  );

  const allItems = useMemo(
    () => sections.flatMap((section) => section.items),
    [sections]
  );

  const checkedCount = allItems.filter((item) =>
    checkedDocs.includes(item.id)
  ).length;
  const totalCount = allItems.length;
  const percentage = totalCount
    ? Math.round((checkedCount / totalCount) * 100)
    : 0;

  const visibleSections =
    activeFilter === "all"
      ? sections
      : sections.filter((section) => section.id === activeFilter);

  return (
    <section id="documents" className="space-y-5">
      <SectionHeader
        eyebrow="Document Checklist"
        title="France Tourist Visa Document Checklist"
        subtitle={`Tailored for ${activeCategory.label} applicants in Cyprus traveling to France for tourism (${duration}-day stay). Tick items off as you prepare your dossier.`}
      />

      {/* Applicant Profile Selector + 4 Duration Cards */}
      <div className="rounded-2xl border border-[#DAE4FB] bg-[#EEF3FD] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-display text-[14px] font-extrabold text-[#14206B]">
              Select Applicant Category &amp; Stay Duration
            </p>
            <p className="text-[12px] text-[#5C6488]">
              Checklist dynamically adjusts for Cyprus Students, Employees, and Self-Employed applicants
            </p>
          </div>
          <span className="rounded-full bg-[#14206B] px-3 py-1 text-[11px] font-bold text-white">
            Schengen Type C
          </span>
        </div>

        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
          {APPLICANT_CATEGORIES.map((item) => {
            const active = category === item.id;
            const Icon = CATEGORY_ICONS[item.id] || GraduationCap;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onCategoryChange?.(item.id)}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                  active
                    ? "border-[#1F52D9] bg-white shadow-sm ring-1 ring-[#1F52D9]"
                    : "border-[#E2E7F4] bg-white/80 hover:border-[#1F52D9]/60 hover:bg-white"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    active
                      ? "bg-[#1F52D9] text-white"
                      : "bg-[#EEF3FD] text-[#14206B]"
                  }`}
                >
                  <Icon size={15} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[13px] font-extrabold text-[#14206B]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#5C6488]">
                    {item.badge}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {VISA_DURATIONS.map((item) => {
            const active = Number(duration) === item.days;
            return (
              <button
                key={item.days}
                type="button"
                onClick={() => onDurationChange(item.days)}
                className={`rounded-xl border p-3 text-left transition ${
                  active
                    ? "border-[#FF2045] bg-[#FF2045] text-white shadow-sm"
                    : "border-[#E2E7F4] bg-white text-[#14206B] hover:border-[#1F52D9]"
                }`}
              >
                <p className="font-display text-[14px] font-extrabold tabular-nums">
                  {item.label}
                </p>
                <p
                  className={`mt-0.5 text-[11px] ${
                    active ? "text-white/90" : "text-[#5C6488]"
                  }`}
                >
                  {item.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-[#E2E7F4] bg-white shadow-[0_1px_2px_rgba(20,32,107,0.04),0_8px_26px_rgba(20,32,107,0.06)]">
        <div className="border-b border-[#E2E7F4] bg-[#F6F9FF] px-4 pb-4 pt-5 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-display text-[19px] font-extrabold leading-none tabular-nums text-[#14206B]">
                {checkedCount} of {totalCount} Documents Checked
              </span>
              <p className="mt-1 text-[11.5px] text-[#5C6488]">
                Includes dynamic{" "}
                <strong className="text-[#14206B]">
                  Cyprus {activeCategory.label}
                </strong>{" "}
                &amp;{" "}
                <strong className="text-[#14206B]">
                  {duration}-day travel itinerary
                </strong>{" "}
                requirements
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 rounded-xl border border-[#E3E8F2] bg-white p-1">
                {VISA_DURATIONS.map((d) => (
                  <button
                    key={d.days}
                    type="button"
                    onClick={() => onDurationChange(d.days)}
                    className={`rounded-lg px-2 py-1 text-[11px] font-bold tabular-nums transition ${
                      duration === d.days
                        ? "bg-[#0F2454] text-white"
                        : "text-[#5B667A] hover:text-[#0F2454]"
                    }`}
                  >
                    {d.days}d
                  </button>
                ))}
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold tabular-nums text-[#189C56] ring-1 ring-emerald-200">
                {percentage}% Ready
              </span>
              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={onResetDocs}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-[#5B667A] hover:bg-slate-200/70 hover:text-[#0F2454]"
                >
                  <RotateCcw size={11} />
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-[#189C56] transition-[width] duration-500 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`shrink-0 rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold transition ${
                activeFilter === "all"
                  ? "border-[#1745C8] bg-[#EEF3FB] text-[#1745C8]"
                  : "border-[#E3E8F2] bg-white text-[#5B667A] hover:border-slate-300"
              }`}
            >
              All Sections ({totalCount})
            </button>
            {sections.map((section) => {
              const active = activeFilter === section.id;
              const secChecked = section.items.filter((i) =>
                checkedDocs.includes(i.id)
              ).length;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveFilter(section.id)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold transition ${
                    active
                      ? "border-[#1745C8] bg-[#EEF3FB] text-[#1745C8]"
                      : "border-[#E3E8F2] bg-white text-[#5B667A] hover:border-slate-300"
                  }`}
                >
                  <span>
                    {section.number}. {section.shortTitle}
                  </span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-bold tabular-nums ${
                      active
                        ? "bg-white text-[#1745C8]"
                        : "bg-slate-100 text-[#5B667A]"
                    }`}
                  >
                    {secChecked}/{section.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[#E3E8F2]">
          {visibleSections.map((section) => (
            <div key={section.id}>
              <div className="flex items-center justify-between bg-[#F1F5FD] px-4 py-2.5 sm:px-5">
                <h3 className="font-display text-[13px] font-extrabold text-[#0F2454]">
                  {section.number}. {section.title}
                </h3>
                <span className="text-[11px] font-bold tabular-nums text-[#1745C8]">
                  {
                    section.items.filter((i) => checkedDocs.includes(i.id))
                      .length
                  }{" "}
                  / {section.items.length}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {section.items.map((doc) => {
                  const isChecked = checkedDocs.includes(doc.id);
                  const tipOpen = openTip === doc.id;
                  return (
                    <div
                      key={doc.id}
                      className={`px-4 py-3.5 transition sm:px-5 ${
                        isChecked ? "bg-emerald-50/35" : "hover:bg-slate-50/70"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={isChecked}
                          aria-label={`Mark ${doc.title} as ready`}
                          onClick={() => onToggleDoc(doc.id)}
                          className={`mt-0.5 flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-md border-2 transition ${
                            isChecked
                              ? "border-[#189C56] bg-[#189C56] text-white"
                              : "border-slate-300 bg-white hover:border-[#1745C8]"
                          }`}
                        >
                          {isChecked && <Check size={12} strokeWidth={3.2} />}
                        </button>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-1.5">
                              <h4
                                className={`text-[13px] font-bold leading-snug ${
                                  isChecked
                                    ? "text-slate-500 line-through decoration-slate-300"
                                    : "text-[#0F2454]"
                                }`}
                              >
                                {doc.title}
                              </h4>
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenTip(tipOpen ? null : doc.id)
                                }
                                aria-label={`Show tip for ${doc.title}`}
                                aria-expanded={tipOpen}
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition ${
                                  tipOpen
                                    ? "bg-[#EEF3FB] text-[#1745C8]"
                                    : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                                }`}
                              >
                                <Info size={13} />
                              </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              {doc.actions ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={onFillOnline}
                                    className="inline-flex items-center gap-1 rounded-full bg-[#FFF3F5] px-2.5 py-1 text-[11px] font-bold text-[#EF1F3A] ring-1 ring-[#FDE2E7] transition hover:bg-[#FDE2E7]"
                                  >
                                    Fill Online
                                    <ExternalLink size={11} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={onDownloadForm}
                                    className="inline-flex items-center gap-1 rounded-full border border-[#E3E8F2] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F2454] transition hover:bg-slate-50"
                                  >
                                    Download PDF
                                    <Download size={11} />
                                  </button>
                                </>
                              ) : doc.optional ? (
                                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 ring-1 ring-amber-200">
                                  Optional
                                </span>
                              ) : (
                                <span className="rounded-full bg-[#EEF3FB] px-2.5 py-0.5 text-[10px] font-bold text-[#1745C8]">
                                  Mandatory
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="mt-1 text-[12px] leading-relaxed text-[#5B667A]">
                            {doc.detail}
                          </p>

                          {tipOpen && (
                            <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3 py-2 text-[11.5px] text-amber-900">
                              <Lightbulb
                                size={14}
                                className="mt-0.5 shrink-0 text-amber-600"
                              />
                              <span>{doc.tip}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
