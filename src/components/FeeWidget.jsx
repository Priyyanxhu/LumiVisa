import {
  ArrowRight,
  Calculator,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  APPLICANT_CATEGORIES,
  VISA_DURATIONS,
  computeFees,
  formatEUR,
} from "../data";
import Flag from "./Flag";

export default function FeeWidget({
  category,
  setCategory,
  duration,
  setDuration,
  travelers,
  setTravelers,
  includeAddon,
  setIncludeAddon,
  onProceed,
  embedded = false,
}) {
  const fees = computeFees({ duration, travelers, includeAddon });

  return (
    <div
      id={embedded ? undefined : "visa-fee-widget"}
      className={
        embedded
          ? "bg-white"
          : "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-widget"
      }
    >
      <div className="border-b border-slate-100 bg-gradient-to-br from-white via-white to-blue-50/70 px-5 pb-4 pt-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/25">
              <Calculator size={17} strokeWidth={2.1} />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-[15.5px] font-bold leading-snug text-slate-900">
                Calculate Fee &amp; Start Application
              </h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-slate-500">
                <Flag code="france" className="h-2.5 w-3.5" />
                France Tourist Visa (Type C)
                <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-wide text-emerald-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Live
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 px-5 pb-5 pt-4">
        <div>
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
            Applicant Category (Cyprus)
          </p>
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
            {APPLICANT_CATEGORIES.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id)}
                  aria-pressed={active}
                  className={`rounded-lg px-2.5 py-2 text-[11.5px] font-semibold transition ${
                    active
                      ? "bg-white text-blue-700 shadow-sm ring-1 ring-slate-200/70"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
              Visa Stay Duration
            </p>
            <span className="text-[10.5px] font-medium text-slate-400">
              Schengen Type C
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {VISA_DURATIONS.map((item) => {
              const active = Number(duration) === item.days;
              return (
                <button
                  key={item.days}
                  type="button"
                  onClick={() => setDuration(item.days)}
                  aria-pressed={active}
                  className={`relative rounded-xl border px-3 py-2.5 text-left transition ${
                    active
                      ? "border-blue-600 bg-blue-50/70 ring-1 ring-blue-600"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`font-display text-[13px] font-bold tabular-nums ${
                        active ? "text-blue-700" : "text-slate-900"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                        active
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {active && <Check size={10} strokeWidth={3} />}
                    </span>
                  </div>
                  <span
                    className={`mt-0.5 block text-[10px] ${
                      active ? "text-blue-600" : "text-slate-500"
                    }`}
                  >
                    {item.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-600 ring-1 ring-slate-200">
              <Users size={15} />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-slate-900">
                Travelers
              </p>
              <p className="text-[10.5px] text-slate-500">
                Adults / Students
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTravelers((c) => Math.max(1, c - 1))}
              disabled={travelers <= 1}
              aria-label="Decrease travelers"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
            >
              <Minus size={13} />
            </button>
            <span className="w-5 text-center font-display text-[13.5px] font-bold tabular-nums text-slate-900">
              {travelers}
            </span>
            <button
              type="button"
              onClick={() => setTravelers((c) => Math.min(6, c + 1))}
              disabled={travelers >= 6}
              aria-label="Increase travelers"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
            >
              <Plus size={13} />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIncludeAddon((prev) => !prev)}
          aria-pressed={includeAddon}
          className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition ${
            includeAddon
              ? "border-emerald-200 bg-emerald-50/50"
              : "border-slate-200 bg-white hover:border-slate-300"
          }`}
        >
          <span
            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
              includeAddon
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-slate-300 bg-white"
            }`}
          >
            {includeAddon && <Check size={11} strokeWidth={3} />}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11.5px] font-semibold text-slate-900">
                Itinerary &amp; €30k Insurance Pack
              </span>
              <span className="text-[11.5px] font-bold tabular-nums text-emerald-700">
                +{formatEUR(fees.duration.addonFee)}/person
              </span>
            </div>
            <p className="mt-0.5 text-[10.5px] text-slate-500">
              {duration}-day travel plan + Schengen €30,000 medical cover
            </p>
          </div>
        </button>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <div className="space-y-2 text-[12px]">
            <div className="flex items-center justify-between text-slate-600">
              <span>
                Official Schengen Visa Fee ({fees.travelers} ×{" "}
                {formatEUR(fees.officialFeePerPerson)})
              </span>
              <span className="font-semibold tabular-nums text-slate-900">
                {formatEUR(fees.officialTotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>
                Service &amp; Document Audit ({fees.duration.label})
              </span>
              <span className="font-semibold tabular-nums text-slate-900">
                {formatEUR(fees.serviceTotal)}
              </span>
            </div>
            {includeAddon && (
              <div className="flex items-center justify-between text-slate-600">
                <span>Travel Itinerary &amp; Insurance Add-on</span>
                <span className="font-semibold tabular-nums text-emerald-700">
                  {formatEUR(fees.addonTotal)}
                </span>
              </div>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5">
            <span className="text-[12.5px] font-bold text-slate-900">
              Total Payable Amount
            </span>
            <span className="font-display text-[20px] font-extrabold tabular-nums text-blue-600">
              {formatEUR(fees.total)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onProceed}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-[13.5px] font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 active:scale-[0.99]"
        >
          Proceed to Application Form
          <ArrowRight size={15} />
        </button>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck size={13} className="text-emerald-600" />
          Cyprus resident &amp; student document verification included
        </p>
      </div>
    </div>
  );
}
