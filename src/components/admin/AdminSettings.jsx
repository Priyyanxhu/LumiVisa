import { useState } from "react";
import {
  CheckCircle2,
  Plus,
  RotateCcw,
  Settings2,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";

const STAFF_STATUSES = ["Active", "On Leave", "Inactive"];

export default function AdminSettings({
  staffMembers = [],
  setStaffMembers,
  portalSettings = {},
  setPortalSettings,
  onResetPortalData,
}) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [desk, setDesk] = useState("Nicosia VFS Desk");
  const [savedMsg, setSavedMsg] = useState("");

  const flashSaved = (msg) => {
    setSavedMsg(msg);
    setTimeout(() => setSavedMsg(""), 3000);
  };

  const handleAddStaff = (e) => {
    e.preventDefault();
    if (!name.trim() || !role.trim()) return;
    setStaffMembers((prev) => [
      ...prev,
      {
        id: `staff-${Date.now()}`,
        name: name.trim(),
        role: role.trim(),
        desk: desk.trim() || "Nicosia VFS Desk",
        status: "Active",
      },
    ]);
    setName("");
    setRole("");
    flashSaved("Staff member added.");
  };

  const handleCycleStatus = (id) => {
    setStaffMembers((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const idx = STAFF_STATUSES.indexOf(m.status);
        const nextStatus = STAFF_STATUSES[(idx + 1) % STAFF_STATUSES.length];
        return { ...m, status: nextStatus };
      })
    );
    flashSaved("Staff status updated.");
  };

  const handleRemoveStaff = (id) => {
    setStaffMembers((prev) => prev.filter((m) => m.id !== id));
    flashSaved("Staff member removed.");
  };

  const updateSetting = (key, value) => {
    setPortalSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-5">
      {savedMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[12.5px] font-semibold text-emerald-700">
          <CheckCircle2 size={15} />
          {savedMsg}
        </div>
      )}

      {/* Portal & Support Desk Configuration */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Settings2 size={17} />
            </span>
            <div>
              <h3 className="font-display text-[16px] font-extrabold text-slate-900">
                Portal &amp; 24×7 Support Settings
              </h3>
              <p className="text-[12px] text-slate-500">
                Changes sync live with the Applicant Portal header, sidebar,
                footer, and 24×7 Support modal.
              </p>
            </div>
          </div>

          {onResetPortalData && (
            <button
              type="button"
              onClick={() => {
                onResetPortalData();
                flashSaved("All portal & admin demo data reset to defaults.");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11.5px] font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw size={13} />
              Reset Demo Data
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-[11.5px] font-semibold text-slate-700">
              24×7 Support Email
            </span>
            <input
              type="email"
              value={portalSettings.supportEmail || ""}
              onChange={(e) => updateSetting("supportEmail", e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-[12.5px] text-slate-900 focus:border-blue-500 focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11.5px] font-semibold text-slate-700">
              Cyprus Hotline / WhatsApp
            </span>
            <input
              type="text"
              value={portalSettings.supportPhone || ""}
              onChange={(e) => updateSetting("supportPhone", e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-[12.5px] text-slate-900 focus:border-blue-500 focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11.5px] font-semibold text-slate-700">
              Processing Time Estimate
            </span>
            <input
              type="text"
              value={portalSettings.processingEstimate || ""}
              onChange={(e) =>
                updateSetting("processingEstimate", e.target.value)
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-[12.5px] text-slate-900 focus:border-blue-500 focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11.5px] font-semibold text-slate-700">
              VFS Biometrics Center
            </span>
            <input
              type="text"
              value={portalSettings.vfsLocation || ""}
              onChange={(e) => updateSetting("vfsLocation", e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-[12.5px] text-slate-900 focus:border-blue-500 focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11.5px] font-semibold text-slate-700">
              Minimum Schengen Insurance (€)
            </span>
            <input
              type="number"
              min={0}
              step={1000}
              value={portalSettings.minInsuranceEur ?? 30000}
              onChange={(e) =>
                updateSetting(
                  "minInsuranceEur",
                  Math.max(0, Number(e.target.value) || 0)
                )
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-[12.5px] tabular-nums text-slate-900 focus:border-blue-500 focus:outline-none"
            />
          </label>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
          <div>
            <p className="text-[12.5px] font-bold text-slate-900">
              Auto-Queue New Applications for Cyprus Audit
            </p>
            <p className="text-[11.5px] text-slate-500">
              Newly submitted applications automatically appear in the Document
              Verification Queue.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              updateSetting(
                "autoAuditEnabled",
                !portalSettings.autoAuditEnabled
              );
              flashSaved("Audit queue preference saved.");
            }}
            className={`rounded-full px-3.5 py-1.5 text-[11.5px] font-bold transition ${
              portalSettings.autoAuditEnabled
                ? "bg-emerald-600 text-white"
                : "bg-slate-200 text-slate-700"
            }`}
          >
            {portalSettings.autoAuditEnabled ? "Enabled" : "Disabled"}
          </button>
        </div>
      </div>

      {/* Staff Management */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Users size={17} />
          </span>
          <div>
            <h3 className="font-display text-[16px] font-extrabold text-slate-900">
              Cyprus Visa Desk Staff &amp; Permissions
            </h3>
            <p className="text-[12px] text-slate-500">
              Click a status badge to cycle availability or add new reviewers.
            </p>
          </div>
        </div>

        <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200">
          {staffMembers.map((member) => (
            <div
              key={member.id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
            >
              <div>
                <p className="text-[13px] font-bold text-slate-900">
                  {member.name}
                </p>
                <p className="text-[11.5px] text-slate-500">
                  {member.role} · {member.desk}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCycleStatus(member.id)}
                  title="Click to cycle staff status"
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                    member.status === "Active"
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100"
                      : member.status === "On Leave"
                        ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200 hover:bg-amber-100"
                        : "bg-slate-100 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-200"
                  }`}
                >
                  <ShieldCheck size={12} />
                  {member.status}
                </button>
                {staffMembers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveStaff(member.id)}
                    aria-label={`Remove ${member.name}`}
                    className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAddStaff}
          className="mt-4 grid gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[1fr_1fr_1fr_auto]"
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Staff full name..."
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] focus:border-blue-500 focus:outline-none"
          />
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Role (e.g. Visa Auditor)..."
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] focus:border-blue-500 focus:outline-none"
          />
          <input
            type="text"
            value={desk}
            onChange={(e) => setDesk(e.target.value)}
            placeholder="Desk location..."
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] focus:border-blue-500 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={14} />
            Add Staff
          </button>
        </form>
      </div>
    </div>
  );
}
