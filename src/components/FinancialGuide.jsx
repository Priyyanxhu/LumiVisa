import {
  CheckCircle2,
  Lightbulb,
  Landmark,
  Users,
  XCircle,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { formatINR } from "../data";

export default function FinancialGuide({ country }) {
  const { financial } = country;

  return (
    <section id="financials" className="border-b border-slate-100 py-8 lg:py-10">
      <SectionHeader
        eyebrow="Financial Proof"
        title="Proof of funds, without the guesswork"
        subtitle={`Exactly what ${country.name} expects to see, what sponsors are allowed and how to structure your file the first time.`}
        right={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[10.5px] font-semibold text-emerald-700">
            <CheckCircle2 size={12} />
            2026 intake guidelines
          </span>
        }
      />

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
        <div className="grid sm:grid-cols-2">
          <div className="border-b border-slate-100 p-5 sm:border-b-0 sm:border-r sm:p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Landmark size={14} />
              </span>
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                Minimum living funds
              </p>
            </div>
            <p className="mt-3 font-display text-[30px] font-extrabold leading-none tracking-tight text-slate-900">
              {financial.livingValue}
            </p>
            <p className="mt-2 text-[11.5px] leading-relaxed text-slate-500">
              {financial.livingSub}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[9.5px] font-semibold text-slate-600">
                {country.flag} {country.name}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[9.5px] font-semibold text-slate-600">
                Tuition proof required
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[9.5px] font-semibold text-slate-600">
                USD / INR accepted
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
              Accepted bank & loan formats
            </p>
            <ul className="mt-3 space-y-2">
              {financial.accepted.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-1.5 text-[11.5px] leading-snug text-slate-600"
                >
                  <CheckCircle2
                    size={13.5}
                    className="mt-px shrink-0 text-emerald-500"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-dashed border-slate-200 pt-2.5">
              <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-slate-400">
                Usually doesn't count
              </p>
              <div className="mt-1.5 space-y-1">
                {financial.notAccepted.map((item) => (
                  <p
                    key={item}
                    className="flex items-start gap-1.5 text-[10.5px] leading-snug text-slate-400"
                  >
                    <XCircle
                      size={11}
                      className="mt-px shrink-0 text-rose-300"
                    />
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 border-t border-slate-100 p-4 sm:p-5">
          <div className="flex gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600">
              <Users size={14} />
            </span>
            <div>
              <h4 className="text-[11.5px] font-bold text-slate-900">
                Sponsor rules
              </h4>
              <p className="mt-0.5 text-[10.5px] leading-relaxed text-slate-500">
                {financial.sponsorNote}
              </p>
            </div>
          </div>
          <div className="flex gap-2.5 rounded-xl border border-blue-100 bg-blue-50/60 p-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600">
              <Lightbulb size={14} />
            </span>
            <div>
              <h4 className="text-[11.5px] font-bold text-blue-900">
                Counselor tip
              </h4>
              <p className="mt-0.5 text-[10.5px] leading-relaxed text-blue-800/90">
                {financial.counselorTip}
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-2.5 text-[10px] text-slate-400">
        Indicative amounts for the 2026 intake. Living-cost benchmarks and
        embassy fees are updated regularly. Counselling fee shown above is{" "}
        {formatINR(country.fees.portal)}.
      </p>
    </section>
  );
}
