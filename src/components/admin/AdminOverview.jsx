import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Euro,
  FileCheck2,
  TrendingUp,
} from "lucide-react";
import { APPLICANT_CATEGORIES, VISA_DURATIONS, formatEUR } from "../../data";

export function StatusBadge({ status }) {
  const styles = {
    New: "border-blue-200 bg-blue-50 text-blue-700",
    "Docs Under Review": "border-amber-200 bg-amber-50 text-amber-700",
    "Re-upload Requested": "border-rose-200 bg-rose-50 text-rose-700",
    "Ready for VFS": "border-indigo-200 bg-indigo-50 text-indigo-700",
    Approved: "border-emerald-200 bg-emerald-50 text-emerald-700",
    Rejected: "border-rose-200 bg-rose-50 text-rose-700",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
        styles[status] || "border-slate-200 bg-slate-50 text-slate-700"
      }`}
    >
      {status}
    </span>
  );
}

export default function AdminOverview({
  applications,
  pricingRules = VISA_DURATIONS,
  onOpenQueue,
  onReviewApplication,
}) {
  const totalApps = applications.length;
  const pendingAudits = applications.filter((a) =>
    ["New", "Docs Under Review", "Re-upload Requested"].includes(a.status)
  ).length;
  const readyOrApproved = applications.filter((a) =>
    ["Ready for VFS", "Approved"].includes(a.status)
  ).length;

  const paidApps = applications.filter((a) => a.paymentStatus === "Paid");
  const totalRevenue = paidApps.reduce((acc, a) => acc + a.feePaid, 0);
  const officialRevenue = paidApps.reduce((acc, a) => acc + a.officialFee, 0);
  const serviceRevenue = totalRevenue - officialRevenue;

  const activeTiers =
    Array.isArray(pricingRules) && pricingRules.length
      ? pricingRules
      : VISA_DURATIONS;

  const durationStats = activeTiers.map((d) => {
    const count = applications.filter((a) => a.duration === d.days).length;
    const pct = totalApps ? Math.round((count / totalApps) * 100) : 0;
    return { ...d, count, pct };
  });

  const categoryColors = {
    student: "#2563EB",
    employee: "#10B981",
    self_employed: "#F59E0B",
    other: "#64748B",
  };

  const categoryStats = APPLICANT_CATEGORIES.map((cat) => {
    const count = applications.filter((a) => a.category === cat.id).length;
    const pct = totalApps ? Math.round((count / totalApps) * 100) : 0;
    return { ...cat, count, pct, color: categoryColors[cat.id] };
  });

  let cumulativePct = 0;
  const donutGradient = categoryStats
    .map((item) => {
      const start = cumulativePct;
      cumulativePct += item.pct;
      return `${item.color} ${start}% ${cumulativePct}%`;
    })
    .join(", ");

  const getDocReadiness = (app) => {
    const values = Object.values(app.docs || {});
    const verified = values.filter((d) => d.status === "Verified").length;
    return { verified, total: values.length || 17 };
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-slate-500">
              Total France Visa Applications
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FileCheck2 size={16} />
            </span>
          </div>
          <p className="mt-3 font-display text-[28px] font-extrabold leading-none tabular-nums text-slate-900">
            {totalApps}
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-semibold text-emerald-600">
            <TrendingUp size={13} />
            +18% vs last month
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-slate-600">
              Pending Document Audits
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Clock3 size={16} />
            </span>
          </div>
          <p className="mt-3 font-display text-[28px] font-extrabold leading-none tabular-nums text-slate-900">
            {pendingAudits}
          </p>
          <button
            type="button"
            onClick={onOpenQueue}
            className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-semibold text-blue-600 hover:text-blue-700"
          >
            Review Queue
            <ArrowUpRight size={13} />
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-slate-500">
              Ready for VFS / Approved
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={16} />
            </span>
          </div>
          <p className="mt-3 font-display text-[28px] font-extrabold leading-none tabular-nums text-slate-900">
            {readyOrApproved}
          </p>
          <p className="mt-2 text-[11.5px] text-slate-500">
            Schengen Type C dossiers cleared
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold text-slate-500">
              Total Revenue Collected
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Euro size={16} />
            </span>
          </div>
          <p className="mt-3 font-display text-[28px] font-extrabold leading-none tabular-nums text-slate-900">
            {formatEUR(totalRevenue)}
          </p>
          <p className="mt-2 text-[11px] tabular-nums text-slate-500">
            Official: <strong className="text-slate-700">{formatEUR(officialRevenue)}</strong> · Service:{" "}
            <strong className="text-emerald-700">{formatEUR(serviceRevenue)}</strong>
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-display text-[15px] font-bold text-slate-900">
            Applications by Stay Duration
          </h3>
          <p className="mt-0.5 text-[12px] text-slate-500">
            Distribution across 15, 30, 60, and 90-day Schengen Type C stays
          </p>

          <div className="mt-5 space-y-3.5">
            {durationStats.map((item) => (
              <div key={item.days}>
                <div className="mb-1 flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-slate-800">
                    {item.label}{" "}
                    <span className="font-normal text-slate-400">
                      ({item.subtitle})
                    </span>
                  </span>
                  <span className="font-bold tabular-nums text-slate-900">
                    {item.count} ({item.pct}%)
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-500"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-display text-[15px] font-bold text-slate-900">
            Applications by Applicant Category
          </h3>
          <p className="mt-0.5 text-[12px] text-slate-500">
            Cyprus applicant breakdown across Student, Employee, and Business tiers
          </p>

          <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row">
            <div
              className="relative flex h-36 w-36 shrink-0 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(${donutGradient || "#E2E8F0 0% 100%"})`,
              }}
            >
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white shadow-inner">
                <span className="font-display text-[20px] font-extrabold tabular-nums text-slate-900">
                  {totalApps}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Total
                </span>
              </div>
            </div>

            <div className="w-full flex-1 space-y-2.5">
              {categoryStats.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between text-[12.5px]"
                >
                  <span className="flex items-center gap-2 font-medium text-slate-700">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    {cat.label}
                  </span>
                  <span className="font-bold tabular-nums text-slate-900">
                    {cat.count}{" "}
                    <span className="font-normal text-slate-400">
                      ({cat.pct}%)
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h3 className="font-display text-[15px] font-bold text-slate-900">
              Recent Applications
            </h3>
            <p className="text-[12px] text-slate-500">
              Latest {Math.min(8, applications.length)} of {applications.length}{" "}
              France Tourist Visa submissions from Cyprus
            </p>
          </div>
        </div>

        {/* Responsive Card View (< xl) */}
        <div className="divide-y divide-slate-100 xl:hidden">
          {applications.slice(0, 8).map((app) => {
            const { verified, total } = getDocReadiness(app);
            return (
              <div key={app.id} className="space-y-2.5 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold tabular-nums text-blue-600">
                        {app.id}
                      </span>
                      <StatusBadge status={app.status} />
                    </div>
                    <p className="mt-1 font-semibold text-slate-900">
                      {app.fullName}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {app.passportNumber} ·{" "}
                      <span className="capitalize">
                        {app.category.replace("_", "-")}
                      </span>{" "}
                      · {app.duration} Days · {app.travelers || 1}{" "}
                      {(app.travelers || 1) === 1 ? "Applicant" : "Applicants"}
                    </p>
                  </div>
                  <div className="text-right tabular-nums">
                    <p className="font-bold text-slate-900">
                      {formatEUR(app.feePaid)}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Docs: {verified}/{total}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onReviewApplication(app)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                >
                  Review Application
                </button>
              </div>
            );
          })}
        </div>

        <div className="hidden overflow-x-auto xl:block">
          <table className="w-full text-left text-[12.5px]">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Application ID</th>
                <th className="px-4 py-3">Applicant</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Docs Verified</th>
                <th className="px-4 py-3">Fee</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {applications.slice(0, 8).map((app) => {
                const { verified, total } = getDocReadiness(app);
                return (
                  <tr key={app.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-semibold tabular-nums text-blue-600">
                      {app.id}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">
                        {app.fullName}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {app.passportNumber}
                      </p>
                    </td>
                    <td className="px-4 py-3 capitalize text-slate-700">
                      {app.category.replace("_", "-")}
                    </td>
                    <td className="px-4 py-3 font-semibold tabular-nums text-slate-800">
                      {app.duration} Days
                    </td>
                    <td className="px-4 py-3 tabular-nums text-slate-600">
                      {verified}/{total}
                    </td>
                    <td className="px-4 py-3 font-semibold tabular-nums text-slate-900">
                      {formatEUR(app.feePaid)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onReviewApplication(app)}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                      >
                        Review Application
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
