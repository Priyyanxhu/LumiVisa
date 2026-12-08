import { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Printer,
  Search,
  Send,
} from "lucide-react";
import Modal from "./Modal";
import { formatEUR } from "../data";

function buildTrackResult(app, processingEstimate = "~15 Working Days") {
  const docVals = Object.values(app.docs || {});
  const verifiedDocs = docVals.filter((d) => d.status === "Verified").length;
  const rejectedDocs = docVals.filter((d) => d.status === "Rejected");
  const totalDocs = docVals.length || 17;

  const isAuditDone = [
    "Ready for VFS",
    "Approved",
    "Rejected",
  ].includes(app.status);
  const isVfsDone = ["Approved", "Rejected"].includes(app.status);
  const isDecisionDone = app.status === "Approved";

  return {
    refId: app.id,
    applicantName: app.fullName,
    duration: app.duration,
    travelers: app.travelers || 1,
    arrivalDate: app.arrivalDate,
    status: app.status,
    paymentStatus: app.paymentStatus,
    feePaid: app.feePaid,
    verifiedDocs,
    totalDocs,
    rejectedDocs,
    eta:
      app.status === "Approved"
        ? "Decision finalized — passport ready for collection"
        : app.status === "Re-upload Requested"
          ? `Action needed: ${rejectedDocs.length || 1} document(s) require re-upload`
          : `${processingEstimate} from VFS Nicosia Biometrics`,
    steps: [
      {
        label: `Application & Fee (${app.paymentStatus})`,
        done: app.paymentStatus === "Paid",
      },
      {
        label: `Cyprus Residency & Document Audit (${verifiedDocs}/${totalDocs} verified)`,
        done: isAuditDone,
      },
      {
        label: "VFS Nicosia Biometrics & Dossier Submission",
        done: isVfsDone,
      },
      {
        label:
          app.status === "Rejected"
            ? "French Consulate Decision (Refused)"
            : "French Consulate Decision",
        done: isDecisionDone,
      },
    ],
  };
}

export function TrackModal({
  open,
  onClose,
  initialRef = "",
  applications = [],
  processingEstimate = "~15 Working Days",
}) {
  const defaultSample = applications[0]?.id || "FR-2026-1084";
  const [refId, setRefId] = useState(initialRef || defaultSample);
  const [result, setResult] = useState(null);
  const [notFoundError, setNotFoundError] = useState("");

  useEffect(() => {
    if (!open) return;
    const target = initialRef || applications[0]?.id || "FR-2026-1084";
    setRefId(target);
    setNotFoundError("");
    if (initialRef) {
      const match = applications.find(
        (a) => a.id.toUpperCase() === initialRef.trim().toUpperCase()
      );
      if (match) {
        setResult(buildTrackResult(match, processingEstimate));
      } else {
        setResult(null);
        setNotFoundError(
          `No application found for reference "${initialRef.trim().toUpperCase()}".`
        );
      }
    } else {
      setResult(null);
    }
  }, [open, initialRef, applications, processingEstimate]);

  const lookupReference = (rawCode) => {
    const cleaned = rawCode.trim().toUpperCase();
    if (!cleaned) {
      setResult(null);
      setNotFoundError("Please enter your application reference ID (e.g. FR-2026-1084).");
      return;
    }
    const match = applications.find((a) => a.id.toUpperCase() === cleaned);
    if (!match) {
      setResult(null);
      setNotFoundError(
        `No France Tourist Visa application found for "${cleaned}". Check your reference ID (e.g. ${defaultSample}).`
      );
      return;
    }
    setNotFoundError("");
    setResult(buildTrackResult(match, processingEstimate));
  };

  const handleTrack = (event) => {
    event.preventDefault();
    lookupReference(refId);
  };

  return (
    <Modal open={open} onClose={onClose} size="md">
      <div className="p-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF3FB] text-[#1745C8]">
            <Search size={17} />
          </span>
          <div>
            <h3 className="font-display text-[17px] font-extrabold text-[#0F2454]">
              Track France Tourist Visa
            </h3>
            <p className="text-[12px] text-[#5B667A]">
              Enter your Tripgation reference ID (e.g. {defaultSample}) to check
              live progress.
            </p>
          </div>
        </div>

        <form onSubmit={handleTrack} className="mt-4 flex gap-2">
          <input
            type="text"
            value={refId}
            onChange={(e) => {
              setRefId(e.target.value);
              setNotFoundError("");
            }}
            placeholder={`e.g. ${defaultSample}`}
            className="flex-1 rounded-xl border border-[#E3E8F2] px-3.5 py-2.5 text-[13px] uppercase text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#EF1F3A] px-4 py-2.5 text-[13px] font-bold text-white transition hover:bg-[#D91630]"
          >
            Track
          </button>
        </form>

        {applications.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#5B667A]">
            <span>Quick lookup:</span>
            {applications.slice(0, 3).map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  setRefId(app.id);
                  lookupReference(app.id);
                }}
                className="rounded-md border border-[#E3E8F2] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#1745C8] hover:border-[#1745C8]"
              >
                {app.id}
              </button>
            ))}
          </div>
        )}

        {notFoundError && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12px] font-medium text-rose-700">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />
            <span>{notFoundError}</span>
          </div>
        )}

        {result && (
          <div className="mt-4 rounded-xl border border-[#E3E8F2] bg-[#F8FAFC] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-display text-[14px] font-bold tabular-nums text-[#0F2454]">
                  {result.refId}
                </span>
                <p className="text-[11.5px] font-semibold text-[#5B667A]">
                  {result.applicantName} · {result.duration} Days ·{" "}
                  {result.travelers}{" "}
                  {result.travelers === 1 ? "Applicant" : "Applicants"} ·{" "}
                  {formatEUR(result.feePaid)}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${
                  result.status === "Rejected" ||
                  result.status === "Re-upload Requested"
                    ? "bg-rose-50 text-rose-700 ring-rose-200"
                    : "bg-emerald-50 text-[#189C56] ring-emerald-200"
                }`}
              >
                {result.status}
              </span>
            </div>
            <p className="mt-2 text-[12px] text-[#5B667A]">{result.eta}</p>
            <ul className="mt-3 space-y-2">
              {result.steps.map((s) => (
                <li
                  key={s.label}
                  className="flex items-center gap-2 text-[12px] text-[#0F2454]"
                >
                  <CheckCircle2
                    size={14}
                    className={s.done ? "text-[#189C56]" : "text-slate-300"}
                  />
                  <span className={s.done ? "font-semibold" : "text-[#5B667A]"}>
                    {s.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Modal>
  );
}

export function SupportModal({
  open,
  onClose,
  supportEmail = "france-desk@tripgation.com",
  supportPhone = "+357 22 000 842",
  vfsLocation = "Nicosia VFS Center, Cyprus",
  onOpenTrack,
  onOpenApply,
  onSubmitInquiry,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [ticketId, setTicketId] = useState(null);

  useEffect(() => {
    if (!open) {
      setError("");
      setTicketId(null);
    }
  }, [open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please enter your name, email, and question.");
      return;
    }
    setError("");
    const id = onSubmitInquiry
      ? onSubmitInquiry({ name, email, message })
      : `SUP-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketId(id);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <Modal open={open} onClose={onClose} size="md">
      <div className="p-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF3F5] text-[#EF1F3A]">
            <Headphones size={17} />
          </span>
          <div>
            <h3 className="font-display text-[17px] font-extrabold text-[#0F2454]">
              24×7 Cyprus Visa Support Desk
            </h3>
            <p className="text-[12px] text-[#5B667A]">
              Speak with a France Schengen Type C specialist anytime.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-2.5 rounded-xl border border-[#E3E8F2] bg-[#F8FAFC] p-3.5 text-[12px] sm:grid-cols-2">
          <div className="flex items-center gap-2 text-[#0F2454]">
            <Phone size={14} className="shrink-0 text-[#1745C8]" />
            <div>
              <p className="text-[10px] font-semibold uppercase text-[#5B667A]">
                WhatsApp / Hotline
              </p>
              <p className="font-bold">{supportPhone}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[#0F2454]">
            <Mail size={14} className="shrink-0 text-[#1745C8]" />
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase text-[#5B667A]">
                Visa Desk Email
              </p>
              <p className="truncate font-bold">{supportEmail}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[#0F2454] sm:col-span-2">
            <MapPin size={14} className="shrink-0 text-[#EF1F3A]" />
            <span>
              Biometrics Center: <strong>{vfsLocation}</strong>
            </span>
          </div>
        </div>

        {ticketId ? (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-[12.5px] text-emerald-900">
            <p className="flex items-center gap-1.5 font-bold">
              <CheckCircle2 size={15} className="text-[#189C56]" />
              Support Inquiry Received ({ticketId})
            </p>
            <p className="mt-1 text-[12px]">
              A Cyprus France-Visa advisor will reply within 15 minutes.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-2.5">
            {error && (
              <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[11.5px] font-medium text-rose-700">
                {error}
              </p>
            )}
            <div className="grid gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name *"
                className="rounded-xl border border-[#E3E8F2] px-3 py-2 text-[12.5px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address *"
                className="rounded-xl border border-[#E3E8F2] px-3 py-2 text-[12.5px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
              />
            </div>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about Cyprus ARC validity, sponsor letters, VFS slots, or urgent travel..."
              className="w-full rounded-xl border border-[#E3E8F2] px-3 py-2 text-[12.5px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTrack?.();
                  }}
                  className="rounded-xl border border-[#E3E8F2] px-3 py-2 text-[11.5px] font-semibold text-[#0F2454] hover:bg-slate-50"
                >
                  Track Visa
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenApply?.();
                  }}
                  className="rounded-xl border border-[#E3E8F2] px-3 py-2 text-[11.5px] font-semibold text-[#0F2454] hover:bg-slate-50"
                >
                  Apply Online
                </button>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EF1F3A] px-4 py-2 text-[12.5px] font-bold text-white hover:bg-[#D91630]"
              >
                <Send size={13} />
                Send Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
}

export function FormPdfModal({ open, onClose, categoryLabel, duration }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal open={open} onClose={onClose} size="md">
      <div className="p-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF3FB] text-[#1745C8]">
            <FileText size={17} />
          </span>
          <div>
            <h3 className="font-display text-[17px] font-extrabold text-[#0F2454]">
              Schengen Short-Stay (Type C) Form
            </h3>
            <p className="text-[12px] text-[#5B667A]">
              France Tourist Visa · {categoryLabel} · {duration} Days
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-[#E3E8F2] bg-[#F8FAFC] p-4 text-[12px] leading-relaxed text-[#5B667A]">
          <p className="font-bold text-[#0F2454]">
            Pre-formatted CERFA 14076*04 Checklist Summary
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            <li>Destination: France (Main Schengen Destination)</li>
            <li>Visa Type: Short-Stay Uniform Schengen Visa (Type C — Tourism)</li>
            <li>Applicant Residency: Republic of Cyprus</li>
            <li>Selected Stay Duration: {duration} Days</li>
            <li>Applicant Category: {categoryLabel}</li>
          </ul>
        </div>

        <div className="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E3E8F2] px-4 py-2 text-[12.5px] font-semibold text-[#0F2454] hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#EF1F3A] px-4 py-2 text-[12.5px] font-bold text-white hover:bg-[#D91630]"
          >
            <Printer size={14} />
            Print / Save as PDF
          </button>
        </div>
      </div>
    </Modal>
  );
}
