import { useMemo, useState } from "react";
import { Filter, RotateCcw } from "lucide-react";
import { APPLICANT_CATEGORIES, VISA_DURATIONS, formatEUR } from "../../data";
import { APPLICATION_STATUSES, PAYMENT_STATUSES } from "../../adminData";

export default function AdminApplicationsTable({
  applications,
  queueOnly = false,
  searchQuery = "",
  quickStatus = "All",
  onStatusChange,
  onReviewApplication,
}) {
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [durationFilter, setDurationFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const filtered = useMemo(() => {
    return applications.filter((app) => {
      if (
        queueOnly &&
        !["New", "Docs Under Review", "Re-upload Requested"].includes(
          app.status
        )
      ) {
        return false;
      }
      const activeQuick = quickStatus !== "All" ? quickStatus : statusFilter;
      if (activeQuick !== "All" && app.status !== activeQuick) return false;
      if (categoryFilter !== "All" && app.category !== categoryFilter)
        return false;
      if (
        durationFilter !== "All" &&
        String(app.duration) !== String(durationFilter)
      )
        return false;
      if (paymentFilter !== "All" && app.paymentStatus !== paymentFilter)
        return false;
      if (dateFrom && app.arrivalDate < dateFrom) return false;
      if (dateTo && app.arrivalDate > dateTo) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          app.id.toLowerCase().includes(q) ||
          app.fullName.toLowerCase().includes(q) ||
          app.passportNumber.toLowerCase().includes(q) ||
          app.email.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [
    applications,
    queueOnly,
    quickStatus,
    statusFilter,
    categoryFilter,
    durationFilter,
    paymentFilter,
    dateFrom,
    dateTo,
    searchQuery,
  ]);

  const resetFilters = () => {
    setStatusFilter("All");
    setCategoryFilter("All");
    setDurationFilter("All");
    setPaymentFilter("All");
    setDateFrom("");
    setDateTo("");
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[12.5px] font-bold text-slate-900">
            <Filter size={15} className="text-blue-600" />
            {queueOnly
              ? "Document Verification Queue Filters"
              : "Filter Visa Applications"}
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11.5px] font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <RotateCcw size={12} />
            Reset Filters
          </button>
        </div>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            {APPLICATION_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            <option value="All">All Categories</option>
            {APPLICANT_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            <option value="All">All Durations</option>
            {VISA_DURATIONS.map((d) => (
              <option key={d.days} value={d.days}>
                {d.label}
              </option>
            ))}
          </select>

          <select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            <option value="All">All Payments</option>
            {PAYMENT_STATUSES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            aria-label="Arrival from date"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 focus:border-blue-500 focus:outline-none"
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            aria-label="Arrival to date"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Responsive Card View (< xl) so Review & Status never clip */}
        <div className="divide-y divide-slate-100 xl:hidden">
          {filtered.length === 0 ? (
            <p className="px-4 py-10 text-center text-[13px] text-slate-500">
              No France Tourist Visa applications match the current filters.
            </p>
          ) : (
            filtered.map((app) => {
              const docVals = Object.values(app.docs || {});
              const verified = docVals.filter(
                (d) => d.status === "Verified"
              ).length;
              const total = docVals.length || 17;
              const pct = Math.round((verified / total) * 100);
              const catLabel =
                APPLICANT_CATEGORIES.find((c) => c.id === app.category)
                  ?.label || app.category;

              return (
                <div key={app.id} className="space-y-3 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold tabular-nums text-blue-600">
                          {app.id}
                        </span>
                        <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10.5px] font-semibold text-slate-700">
                          {catLabel}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-600">
                          {app.duration} Days · {app.travelers || 1}{" "}
                          {(app.travelers || 1) === 1 ? "Applicant" : "Applicants"} · Arr:{" "}
                          {app.arrivalDate}
                        </span>
                      </div>
                      <p className="mt-1 font-semibold text-slate-900">
                        {app.fullName}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {app.email} ·{" "}
                        <span className="font-mono font-medium text-slate-700">
                          {app.passportNumber}
                        </span>
                      </p>
                    </div>
                    <div className="text-right tabular-nums">
                      <p className="font-bold text-slate-900">
                        {formatEUR(app.feePaid)}
                      </p>
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          app.paymentStatus === "Paid"
                            ? "bg-emerald-50 text-emerald-700"
                            : app.paymentStatus === "Refunded"
                              ? "bg-rose-50 text-rose-700"
                              : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {app.paymentStatus}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] font-semibold tabular-nums text-slate-700">
                      <span>
                        {verified}/{total} Verified
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <select
                      value={app.status}
                      onChange={(e) =>
                        onStatusChange(app.id, e.target.value)
                      }
                      aria-label={`Status for ${app.id}`}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11.5px] font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                    >
                      {APPLICATION_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => onReviewApplication(app)}
                      className="rounded-xl bg-blue-600 px-3.5 py-1.5 text-[11.5px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
                    >
                      Review Application
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Desktop Table View (xl+) */}
        <div className="hidden overflow-x-auto xl:block">
          <table className="w-full text-left text-[12.5px]">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Application ID</th>
                <th className="px-4 py-3">Applicant &amp; Passport</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Duration &amp; Arrival</th>
                <th className="px-4 py-3">Document Readiness</th>
                <th className="px-4 py-3">Fee Paid &amp; Payment</th>
                <th className="px-4 py-3">Application Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-10 text-center text-[13px] text-slate-500"
                  >
                    No France Tourist Visa applications match the current
                    filters.
                  </td>
                </tr>
              ) : (
                filtered.map((app) => {
                  const docVals = Object.values(app.docs || {});
                  const verified = docVals.filter(
                    (d) => d.status === "Verified"
                  ).length;
                  const total = docVals.length || 17;
                  const pct = Math.round((verified / total) * 100);

                  const catLabel =
                    APPLICANT_CATEGORIES.find((c) => c.id === app.category)
                      ?.label || app.category;

                  return (
                    <tr key={app.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-bold tabular-nums text-blue-600">
                        {app.id}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-slate-900">
                          {app.fullName}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {app.email} ·{" "}
                          <span className="font-mono font-medium text-slate-700">
                            {app.passportNumber}
                          </span>
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                          {catLabel}
                        </span>
                      </td>
                      <td className="px-4 py-3 tabular-nums">
                        <p className="font-semibold text-slate-900">
                          {app.duration} Days ({app.travelers || 1}{" "}
                          {(app.travelers || 1) === 1 ? "App" : "Apps"})
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Arr: {app.arrivalDate}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="w-32">
                          <div className="flex justify-between text-[11px] font-semibold tabular-nums text-slate-700">
                            <span>
                              {verified}/{total} Verified
                            </span>
                            <span>{pct}%</span>
                          </div>
                          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-emerald-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 tabular-nums">
                        <p className="font-bold text-slate-900">
                          {formatEUR(app.feePaid)}
                        </p>
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            app.paymentStatus === "Paid"
                              ? "bg-emerald-50 text-emerald-700"
                              : app.paymentStatus === "Refunded"
                                ? "bg-rose-50 text-rose-700"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {app.paymentStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={app.status}
                          onChange={(e) =>
                            onStatusChange(app.id, e.target.value)
                          }
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11.5px] font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                        >
                          {APPLICATION_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onReviewApplication(app)}
                          className="rounded-xl bg-blue-600 px-3 py-1.5 text-[11.5px] font-semibold text-white shadow-sm transition hover:bg-blue-700"
                        >
                          Review Application
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
