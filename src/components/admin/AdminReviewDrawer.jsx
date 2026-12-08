import { useMemo } from "react";
import { createPortal } from "react-dom";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  MapPin,
  Plane,
  X,
  XCircle,
} from "lucide-react";
import { buildChecklistSections, formatEUR, getCategoryConfig } from "../../data";
import { StatusBadge } from "./AdminOverview";

export default function AdminReviewDrawer({
  application,
  onClose,
  onUpdateDoc,
  onUpdateStatus,
  customDocs = {},
  optionalDocs = [],
  hiddenDocs = [],
  minInsuranceEur = 30000,
}) {
  const sections = useMemo(() => {
    if (!application) return [];
    return buildChecklistSections(
      application.category,
      application.duration,
      customDocs,
      optionalDocs,
      hiddenDocs,
      minInsuranceEur
    );
  }, [application, customDocs, optionalDocs, hiddenDocs, minInsuranceEur]);

  if (!application) return null;

  const categoryConfig = getCategoryConfig(application.category);

  const handleAction = (newStatus) => {
    onUpdateStatus(application.id, newStatus);
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[95] flex justify-end"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative flex h-full w-full max-w-6xl flex-col bg-slate-50 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-[17px] font-extrabold tabular-nums text-blue-600">
              {application.id}
            </span>
            <span className="text-[15px] font-bold text-slate-900">
              {application.fullName}
            </span>
            <StatusBadge status={application.status} />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close review workspace"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-800"
          >
            <X size={17} />
          </button>
        </div>

        <div className="grid flex-1 overflow-y-auto lg:grid-cols-[380px_1fr]">
          {/* Left Pane — Applicant & Trip Profile */}
          <div className="space-y-4 border-b border-slate-200 bg-white p-5 lg:border-b-0 lg:border-r">
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-400">
                Personal &amp; Cyprus Residency
              </p>
              <dl className="mt-3 space-y-2.5 text-[12.5px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Full Name</dt>
                  <dd className="font-semibold text-slate-900">
                    {application.fullName}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Passport No.</dt>
                  <dd className="font-mono font-semibold text-slate-900">
                    {application.passportNumber}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Nationality</dt>
                  <dd className="font-semibold text-slate-900">
                    {application.nationality}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Phone</dt>
                  <dd className="font-semibold text-slate-900">
                    {application.phone}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Email</dt>
                  <dd className="truncate font-semibold text-slate-900">
                    {application.email}
                  </dd>
                </div>
                <div className="pt-1">
                  <dt className="flex items-center gap-1 text-slate-500">
                    <MapPin size={12} className="text-blue-600" />
                    Cyprus Residential Address
                  </dt>
                  <dd className="mt-1 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-[12px] font-medium text-slate-800">
                    {application.cyprusAddress}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <p className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-400">
                <GraduationCap size={13} className="text-blue-600" />
                Category Profile ({categoryConfig.label})
              </p>
              <div className="mt-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[12px]">
                {application.category === "student" && (
                  <>
                    <p className="font-semibold text-slate-900">
                      {application.categoryDetails?.institution}
                    </p>
                    <p className="mt-0.5 text-slate-500">
                      Student ID:{" "}
                      <span className="font-mono font-semibold text-slate-700">
                        {application.categoryDetails?.studentId}
                      </span>
                    </p>
                  </>
                )}
                {application.category === "employee" && (
                  <>
                    <p className="font-semibold text-slate-900">
                      {application.categoryDetails?.companyName}
                    </p>
                    <p className="mt-0.5 text-slate-500">
                      Role: {application.categoryDetails?.designation}
                    </p>
                  </>
                )}
                {application.category === "self_employed" && (
                  <>
                    <p className="font-semibold text-slate-900">
                      {application.categoryDetails?.businessName}
                    </p>
                    <p className="mt-0.5 text-slate-500">
                      Reg No: {application.categoryDetails?.businessRegNo}
                    </p>
                  </>
                )}
                {application.category === "other" && (
                  <p className="font-semibold text-slate-900">
                    ARC: {application.categoryDetails?.arcNumber}
                  </p>
                )}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <p className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-400">
                <Plane size={13} className="text-blue-600" />
                France Trip Summary
              </p>
              <dl className="mt-2.5 space-y-2 text-[12px]">
                <div className="flex justify-between">
                  <dt className="text-slate-500">Purpose</dt>
                  <dd className="font-semibold text-emerald-700">
                    {application.purpose}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Stay Duration</dt>
                  <dd className="font-semibold tabular-nums text-slate-900">
                    {application.duration} Days
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Travelers</dt>
                  <dd className="font-semibold tabular-nums text-slate-900">
                    {application.travelers || 1}{" "}
                    {(application.travelers || 1) === 1
                      ? "Applicant"
                      : "Applicants"}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Arrival → Departure</dt>
                  <dd className="font-semibold tabular-nums text-slate-900">
                    {application.arrivalDate} → {application.departureDate}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Fee Paid</dt>
                  <dd className="font-bold tabular-nums text-blue-600">
                    {formatEUR(application.feePaid)} ({application.paymentStatus})
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Pane — 4-Part Document Verification Checklist */}
          <div className="space-y-4 p-5 sm:p-6">
            <div>
              <h3 className="font-display text-[16px] font-extrabold text-slate-900">
                4-Part Document Verification Checklist
              </h3>
              <p className="text-[12px] text-slate-500">
                Inspect each uploaded document and mark as Verified, Rejected,
                or Pending.
              </p>
            </div>

            {sections.map((section) => (
              <div
                key={section.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="border-b border-slate-100 bg-slate-50 px-4 py-2.5">
                  <h4 className="font-display text-[13px] font-bold text-slate-900">
                    {section.number}. {section.title}
                  </h4>
                </div>
                <div className="divide-y divide-slate-100">
                  {section.items.map((item) => {
                    const docState = application.docs?.[item.id] || {
                      status: "Pending",
                      comment: "",
                      fileName: `${item.id}.pdf`,
                    };
                    return (
                      <div key={item.id} className="p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <p className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-slate-900">
                              <span>{item.title}</span>
                              {item.optional && (
                                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 ring-1 ring-amber-200">
                                  Optional
                                </span>
                              )}
                            </p>
                            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] font-medium text-blue-600">
                              <span className="inline-flex items-center gap-1">
                                <FileText size={11} />
                                {docState.fileName}
                              </span>
                              {docState.uploadedByUser && (
                                <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                                  Uploaded Scan
                                </span>
                              )}
                              {docState.fileDataUrl && (
                                <a
                                  href={docState.fileDataUrl}
                                  download={docState.fileName}
                                  className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 hover:bg-slate-200"
                                >
                                  <Download size={10} />
                                  Download
                                </a>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateDoc(
                                  application.id,
                                  item.id,
                                  "Verified",
                                  ""
                                )
                              }
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                                docState.status === "Verified"
                                  ? "border-emerald-600 bg-emerald-600 text-white"
                                  : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300"
                              }`}
                            >
                              <Check size={11} />
                              Verified
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateDoc(
                                  application.id,
                                  item.id,
                                  "Rejected",
                                  docState.comment ||
                                    "Please upload a clearer or updated copy."
                                )
                              }
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                                docState.status === "Rejected"
                                  ? "border-rose-600 bg-rose-600 text-white"
                                  : "border-slate-200 bg-white text-slate-600 hover:border-rose-300"
                              }`}
                            >
                              <XCircle size={11} />
                              Reject
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateDoc(
                                  application.id,
                                  item.id,
                                  "Pending",
                                  ""
                                )
                              }
                              className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                                docState.status === "Pending"
                                  ? "border-amber-500 bg-amber-50 text-amber-700"
                                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                              }`}
                            >
                              Pending
                            </button>
                          </div>
                        </div>

                        {docState.status === "Rejected" && (
                          <div className="mt-2.5">
                            <input
                              type="text"
                              value={docState.comment || ""}
                              onChange={(e) =>
                                onUpdateDoc(
                                  application.id,
                                  item.id,
                                  "Rejected",
                                  e.target.value
                                )
                              }
                              placeholder="Enter rejection note for applicant..."
                              className="w-full rounded-xl border border-rose-200 bg-rose-50/50 px-3 py-2 text-[12px] text-rose-900 placeholder:text-rose-400 focus:border-rose-400 focus:outline-none"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => handleAction("Re-upload Requested")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-[12.5px] font-semibold text-rose-700 transition hover:bg-rose-100"
          >
            <AlertCircle size={15} />
            Request Document Re-upload
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleAction("Ready for VFS")}
              className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-[12.5px] font-semibold text-blue-700 transition hover:bg-blue-100"
            >
              Mark Ready for VFS
            </button>
            <button
              type="button"
              onClick={() => handleAction("Approved")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-[12.5px] font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <CheckCircle2 size={15} />
              Approve &amp; Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
