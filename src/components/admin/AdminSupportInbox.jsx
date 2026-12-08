import { useState } from "react";
import { CheckCircle2, Clock3, Headphones, Mail } from "lucide-react";

const TICKET_STATUSES = ["All", "Open", "In Progress", "Resolved"];

export default function AdminSupportInbox({
  supportTickets = [],
  onUpdateTicketStatus,
}) {
  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All"
      ? supportTickets
      : supportTickets.filter((t) => t.status === filter);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Headphones size={17} />
            </span>
            <div>
              <h3 className="font-display text-[16px] font-extrabold text-slate-900">
                24×7 Support Inquiries Inbox
              </h3>
              <p className="text-[12px] text-slate-500">
                Messages submitted from the Applicant Portal Support &amp; Help
                modal.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TICKET_STATUSES.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilter(st)}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                  filter === st
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200">
          {visible.length === 0 ? (
            <p className="px-4 py-10 text-center text-[13px] text-slate-500">
              No support inquiries match the selected status.
            </p>
          ) : (
            visible.map((ticket) => (
              <div key={ticket.id} className="space-y-2.5 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[12px] font-bold text-blue-600">
                        {ticket.id}
                      </span>
                      <span className="text-[13px] font-bold text-slate-900">
                        {ticket.name}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11.5px] text-slate-500">
                        <Mail size={11} />
                        {ticket.email}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      Received: {ticket.createdAt}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        ticket.status === "Resolved"
                          ? "bg-emerald-50 text-emerald-700"
                          : ticket.status === "In Progress"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {ticket.status === "Resolved" ? (
                        <CheckCircle2 size={11} />
                      ) : (
                        <Clock3 size={11} />
                      )}
                      {ticket.status}
                    </span>

                    <select
                      value={ticket.status}
                      onChange={(e) =>
                        onUpdateTicketStatus(ticket.id, e.target.value)
                      }
                      aria-label={`Status for ${ticket.id}`}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11.5px] font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>
                </div>

                <p className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-[12.5px] leading-relaxed text-slate-700">
                  {ticket.message}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
