import { CheckCircle2, Percent, ShieldCheck } from "lucide-react";
import { formatEUR } from "../../data";

export default function AdminPricingManager({
  pricingRules,
  onUpdatePricing,
  studentDiscountEnabled,
  setStudentDiscountEnabled,
  studentDiscountEur,
  setStudentDiscountEur,
}) {
  const handleFieldChange = (days, field, value) => {
    const num = Math.max(0, Number(value) || 0);
    onUpdatePricing((prev) =>
      prev.map((row) => (row.days === days ? { ...row, [field]: num } : row))
    );
  };

  const handleTextChange = (days, field, value) => {
    onUpdatePricing((prev) =>
      prev.map((row) => (row.days === days ? { ...row, [field]: value } : row))
    );
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-[16px] font-extrabold text-slate-900">
              Pricing, Duration &amp; Add-On Manager
            </h3>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              Changes made here sync live with the Applicant Portal fee
              calculator.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
            <CheckCircle2 size={13} />
            Live Synced with Applicant Portal
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-[12.5px]">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Stay Duration</th>
                <th className="px-4 py-3">Official Schengen Fee (€)</th>
                <th className="px-4 py-3">Agency Service Fee (€)</th>
                <th className="px-4 py-3">Itinerary &amp; €30k Insurance Add-On (€)</th>
                <th className="px-4 py-3">Total With Add-On</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pricingRules.map((row) => {
                const total =
                  row.officialFee + row.serviceFee + row.addonFee;
                return (
                  <tr key={row.days} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <p className="font-bold text-slate-900">{row.label}</p>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        <input
                          type="text"
                          value={row.subtitle}
                          onChange={(e) =>
                            handleTextChange(row.days, "subtitle", e.target.value)
                          }
                          aria-label={`${row.label} subtitle`}
                          className="w-32 rounded-lg border border-slate-200 px-2 py-0.5 text-[11px] text-slate-600 focus:border-blue-500 focus:outline-none"
                        />
                        <input
                          type="text"
                          value={row.entryType}
                          onChange={(e) =>
                            handleTextChange(row.days, "entryType", e.target.value)
                          }
                          aria-label={`${row.label} entry type`}
                          className="w-28 rounded-lg border border-slate-200 px-2 py-0.5 text-[11px] text-slate-600 focus:border-blue-500 focus:outline-none"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={0}
                        value={row.officialFee}
                        onChange={(e) =>
                          handleFieldChange(
                            row.days,
                            "officialFee",
                            e.target.value
                          )
                        }
                        className="w-24 rounded-xl border border-slate-200 px-3 py-1.5 font-semibold tabular-nums text-slate-900 focus:border-blue-500 focus:outline-none"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={0}
                        value={row.serviceFee}
                        onChange={(e) =>
                          handleFieldChange(
                            row.days,
                            "serviceFee",
                            e.target.value
                          )
                        }
                        className="w-24 rounded-xl border border-slate-200 px-3 py-1.5 font-semibold tabular-nums text-slate-900 focus:border-blue-500 focus:outline-none"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={0}
                        value={row.addonFee}
                        onChange={(e) =>
                          handleFieldChange(row.days, "addonFee", e.target.value)
                        }
                        className="w-24 rounded-xl border border-slate-200 px-3 py-1.5 font-semibold tabular-nums text-slate-900 focus:border-blue-500 focus:outline-none"
                      />
                    </td>
                    <td className="px-4 py-3 font-display text-[15px] font-extrabold tabular-nums text-blue-600">
                      {formatEUR(total)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Percent size={17} />
            </span>
            <div>
              <h4 className="text-[14px] font-bold text-slate-900">
                Cyprus Student Service Discount Rule
              </h4>
              <p className="mt-0.5 text-[12px] text-slate-500">
                Automatically reduce the Agency Service Fee for verified
                Cyprus university &amp; college students.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setStudentDiscountEnabled((prev) => !prev)}
            className={`rounded-full px-3.5 py-1.5 text-[11.5px] font-bold transition ${
              studentDiscountEnabled
                ? "bg-emerald-600 text-white"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {studentDiscountEnabled ? "Enabled" : "Disabled"}
          </button>
        </div>

        {studentDiscountEnabled && (
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-[12.5px]">
            <ShieldCheck size={16} className="text-emerald-600" />
            <span className="font-medium text-slate-700">
              Student Service Discount Amount (€):
            </span>
            <input
              type="number"
              min={0}
              max={50}
              value={studentDiscountEur}
              onChange={(e) =>
                setStudentDiscountEur(Math.max(0, Number(e.target.value) || 0))
              }
              className="w-20 rounded-lg border border-emerald-200 bg-white px-2.5 py-1 font-bold tabular-nums text-emerald-700 focus:outline-none"
            />
          </div>
        )}
      </div>
    </div>
  );
}
