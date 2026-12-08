import { useState } from "react";
import { CheckCircle2, Download, RotateCcw } from "lucide-react";
import { formatEUR } from "../../data";
import { downloadInvoicePdf } from "../../utils/invoicePdf";

export default function AdminPayments({ transactions, onIssueRefund }) {
  const [downloadedId, setDownloadedId] = useState(null);

  const handleDownloadInvoice = (tx) => {
    downloadInvoicePdf(tx);
    setDownloadedId(tx.txId);
    setTimeout(() => {
      setDownloadedId((cur) => (cur === tx.txId ? null : cur));
    }, 3500);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="font-display text-[16px] font-extrabold text-slate-900">
            Payments &amp; Invoices
          </h3>
          <p className="text-[12.5px] text-slate-500">
            EUR transaction log for Official Schengen Fees, Service Fees, and
            Add-ons.
          </p>
        </div>
        {downloadedId && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11.5px] font-semibold text-emerald-700">
            <CheckCircle2 size={13} />
            Downloaded {downloadedId}_invoice.pdf
          </span>
        )}
      </div>

      {/* Responsive Card View (< xl) so buttons never clip */}
      <div className="divide-y divide-slate-100 xl:hidden">
        {transactions.map((tx) => (
          <div key={tx.txId} className="space-y-3 p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[13px] font-bold text-blue-600">
                  {tx.txId}
                </p>
                <p className="font-semibold text-slate-900">
                  {tx.applicantName}
                </p>
                <p className="text-[11px] text-slate-500">
                  {tx.applicationId} · {tx.date} · {tx.durationTier} ·{" "}
                  {tx.method}
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-[16px] font-extrabold tabular-nums text-slate-900">
                  {formatEUR(tx.amount)}
                </p>
                <span
                  className={`mt-0.5 inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    tx.status === "Paid"
                      ? "bg-emerald-50 text-emerald-700"
                      : tx.status === "Refunded"
                        ? "bg-rose-50 text-rose-700"
                        : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {tx.status}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleDownloadInvoice(tx)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Download size={12} />
                Download Invoice PDF
              </button>
              {tx.status !== "Refunded" && (
                <button
                  type="button"
                  onClick={() => onIssueRefund(tx.txId, tx.applicationId)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-[11.5px] font-semibold text-rose-700 hover:bg-rose-100"
                >
                  <RotateCcw size={12} />
                  Issue Refund
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View (xl+) */}
      <div className="hidden overflow-x-auto xl:block">
        <table className="w-full text-left text-[12.5px]">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Transaction ID</th>
              <th className="px-4 py-3">Applicant</th>
              <th className="px-4 py-3">Duration Tier</th>
              <th className="px-4 py-3">Amount (€)</th>
              <th className="px-4 py-3">Method</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((tx) => (
              <tr key={tx.txId} className="hover:bg-slate-50/70">
                <td className="px-4 py-3 font-mono font-semibold text-blue-600">
                  {tx.txId}
                </td>
                <td className="px-4 py-3">
                  <p className="font-semibold text-slate-900">
                    {tx.applicantName}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {tx.applicationId} · {tx.date}
                  </p>
                </td>
                <td className="px-4 py-3 font-semibold tabular-nums text-slate-700">
                  {tx.durationTier}
                </td>
                <td className="px-4 py-3 font-display text-[14px] font-extrabold tabular-nums text-slate-900">
                  {formatEUR(tx.amount)}
                </td>
                <td className="px-4 py-3 text-slate-600">{tx.method}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      tx.status === "Paid"
                        ? "bg-emerald-50 text-emerald-700"
                        : tx.status === "Refunded"
                          ? "bg-rose-50 text-rose-700"
                          : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {tx.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadInvoice(tx)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Download size={12} />
                      Download Invoice PDF
                    </button>
                    {tx.status !== "Refunded" && (
                      <button
                        type="button"
                        onClick={() => onIssueRefund(tx.txId, tx.applicationId)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        <RotateCcw size={12} />
                        Issue Refund
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
