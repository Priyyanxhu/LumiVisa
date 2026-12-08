import { useState } from "react";
import {
  ArrowLeft,
  Bell,
  CheckSquare,
  CreditCard,
  FileCheck2,
  FolderKanban,
  Headphones,
  LayoutDashboard,
  Menu,
  Plane,
  Search,
  Settings,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Flag from "../Flag";
import AdminOverview from "./AdminOverview";
import AdminApplicationsTable from "./AdminApplicationsTable";
import AdminReviewDrawer from "./AdminReviewDrawer";
import AdminPricingManager from "./AdminPricingManager";
import AdminPayments from "./AdminPayments";
import AdminChecklistManager from "./AdminChecklistManager";
import AdminSupportInbox from "./AdminSupportInbox";
import AdminSettings from "./AdminSettings";

const NAV_ITEMS = [
  { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { id: "applications", label: "Visa Applications", icon: FolderKanban },
  { id: "queue", label: "Document Verification Queue", icon: FileCheck2 },
  { id: "payments", label: "Payments & Invoices", icon: CreditCard },
  { id: "pricing", label: "Pricing & Duration Rules", icon: SlidersHorizontal },
  { id: "checklist", label: "Checklist Manager", icon: CheckSquare },
  { id: "support", label: "Support Inbox", icon: Headphones },
  { id: "settings", label: "Staff & Settings", icon: Settings },
];

const QUICK_STATUSES = [
  "All",
  "New",
  "Docs Under Review",
  "Re-upload Requested",
  "Ready for VFS",
  "Approved",
];

export default function AdminDashboard({
  onExitAdmin,
  applications,
  setApplications,
  transactions,
  setTransactions,
  pricingRules,
  setPricingRules,
  studentDiscountEnabled,
  setStudentDiscountEnabled,
  studentDiscountEur,
  setStudentDiscountEur,
  customDocs,
  onAddCustomDoc,
  onRemoveCustomDoc,
  optionalDocs,
  onToggleOptional,
  hiddenDocs,
  onToggleHiddenDoc,
  supportTickets = [],
  onUpdateTicketStatus,
  staffMembers,
  setStaffMembers,
  portalSettings,
  setPortalSettings,
  onResetPortalData,
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [quickStatus, setQuickStatus] = useState("All");
  const [reviewAppId, setReviewAppId] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const reviewApp = applications.find((a) => a.id === reviewAppId) || null;

  const handleStatusChange = (appId, newStatus) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: newStatus } : a))
    );
  };

  const handleUpdateDoc = (appId, docId, status, comment) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== appId) return app;
        const current = app.docs?.[docId] || {
          fileName: `${docId}.pdf`,
        };
        return {
          ...app,
          docs: {
            ...app.docs,
            [docId]: {
              ...current,
              status,
              comment,
            },
          },
        };
      })
    );
  };

  const handleIssueRefund = (txId, applicationId) => {
    setTransactions((prev) =>
      prev.map((tx) =>
        tx.txId === txId ? { ...tx, status: "Refunded" } : tx
      )
    );
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId ? { ...app, paymentStatus: "Refunded" } : app
      )
    );
  };

  const pendingCount = applications.filter((a) =>
    ["New", "Docs Under Review", "Re-upload Requested"].includes(a.status)
  ).length;
  const openTicketsCount = supportTickets.filter(
    (t) => t.status !== "Resolved"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Fixed Sidebar (280px) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] shrink-0 flex-col border-r border-slate-200 bg-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <Plane size={16} />
            </span>
            <div className="leading-none">
              <p className="flex items-center gap-1.5 font-display text-[14.5px] font-extrabold text-slate-900">
                France Visa Admin
                <Flag code="france" className="h-2.5 w-3.5" />
              </p>
              <p className="mt-1 text-[9.5px] font-semibold uppercase tracking-wider text-slate-400">
                Schengen Type C Ops
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 lg:hidden"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-[12.5px] font-semibold transition ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <span className="flex min-w-0 flex-1 items-center gap-2.5">
                  <item.icon
                    size={16}
                    className={`shrink-0 ${active ? "text-blue-600" : "text-slate-400"}`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === "queue" && pendingCount > 0 && (
                  <span className="shrink-0 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-amber-700">
                    {pendingCount}
                  </span>
                )}
                {item.id === "support" && openTicketsCount > 0 && (
                  <span className="shrink-0 rounded-full bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-rose-700">
                    {openTicketsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-3 space-y-2.5">
          <button
            type="button"
            onClick={onExitAdmin}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[12px] font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <ArrowLeft size={13} />
            Back to Applicant Portal
          </button>

          <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
              SP
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-bold text-slate-900">
                Sophia Papadopoulou
              </p>
              <p className="truncate text-[10.5px] text-slate-500">
                Nicosia Visa Officer
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-1 items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
                aria-label="Open sidebar"
              >
                <Menu size={17} />
              </button>

              <div className="relative w-full max-w-md">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (activeTab === "overview" && e.target.value.trim()) {
                      setActiveTab("applications");
                    }
                  }}
                  placeholder="Search Applicant Name, ID (FR-2026-...), or Passport..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-[12.5px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="relative flex items-center gap-2">
              <button
                type="button"
                onClick={() => setNotificationsOpen((p) => !p)}
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                aria-label="Notifications"
              >
                <Bell size={16} />
                {(pendingCount > 0 || openTicketsCount > 0) && (
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500" />
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 top-11 z-40 w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                  <p className="text-[11.5px] font-bold text-slate-900">
                    Recent Alerts
                  </p>
                  <ul className="mt-2 space-y-2 text-[11.5px] text-slate-600">
                    {applications[0] && (
                      <li className="rounded-lg bg-slate-50 p-2">
                        <strong>{applications[0].id}</strong> (
                        {applications[0].fullName}) ·{" "}
                        {applications[0].duration}-day application (
                        {applications[0].status}).
                      </li>
                    )}
                    {openTicketsCount > 0 && supportTickets[0] && (
                      <li className="rounded-lg bg-blue-50 p-2 text-blue-900">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab("support");
                            setNotificationsOpen(false);
                          }}
                          className="text-left"
                        >
                          <strong>{openTicketsCount} open support</strong>{" "}
                          ticket(s) — latest from{" "}
                          <strong>{supportTickets[0].name}</strong>
                        </button>
                      </li>
                    )}
                    <li className="rounded-lg bg-amber-50 p-2 text-amber-900">
                      <strong>{pendingCount} applications</strong> awaiting
                      Cyprus document audit.
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {(activeTab === "applications" || activeTab === "queue") && (
            <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-0.5">
              {QUICK_STATUSES.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setQuickStatus(st)}
                  className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                    quickStatus === st
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </header>

        <main className="flex-1 p-4 sm:p-6">
          {activeTab === "overview" && (
            <AdminOverview
              applications={applications}
              pricingRules={pricingRules}
              onOpenQueue={() => setActiveTab("queue")}
              onReviewApplication={(app) => setReviewAppId(app.id)}
            />
          )}

          {activeTab === "applications" && (
            <AdminApplicationsTable
              applications={applications}
              searchQuery={searchQuery}
              quickStatus={quickStatus}
              onStatusChange={handleStatusChange}
              onReviewApplication={(app) => setReviewAppId(app.id)}
            />
          )}

          {activeTab === "queue" && (
            <AdminApplicationsTable
              applications={applications}
              queueOnly
              searchQuery={searchQuery}
              quickStatus={quickStatus}
              onStatusChange={handleStatusChange}
              onReviewApplication={(app) => setReviewAppId(app.id)}
            />
          )}

          {activeTab === "payments" && (
            <AdminPayments
              transactions={transactions}
              onIssueRefund={handleIssueRefund}
            />
          )}

          {activeTab === "pricing" && (
            <AdminPricingManager
              pricingRules={pricingRules}
              onUpdatePricing={setPricingRules}
              studentDiscountEnabled={studentDiscountEnabled}
              setStudentDiscountEnabled={setStudentDiscountEnabled}
              studentDiscountEur={studentDiscountEur}
              setStudentDiscountEur={setStudentDiscountEur}
            />
          )}

          {activeTab === "checklist" && (
            <AdminChecklistManager
              customDocs={customDocs}
              onAddCustomDoc={onAddCustomDoc}
              onRemoveCustomDoc={onRemoveCustomDoc}
              optionalDocs={optionalDocs}
              onToggleOptional={onToggleOptional}
              hiddenDocs={hiddenDocs}
              onToggleHiddenDoc={onToggleHiddenDoc}
              minInsuranceEur={portalSettings?.minInsuranceEur ?? 30000}
            />
          )}

          {activeTab === "support" && (
            <AdminSupportInbox
              supportTickets={supportTickets}
              onUpdateTicketStatus={onUpdateTicketStatus}
            />
          )}

          {activeTab === "settings" && (
            <AdminSettings
              staffMembers={staffMembers}
              setStaffMembers={setStaffMembers}
              portalSettings={portalSettings}
              setPortalSettings={setPortalSettings}
              onResetPortalData={onResetPortalData}
            />
          )}
        </main>
      </div>

      <AdminReviewDrawer
        application={reviewApp}
        onClose={() => setReviewAppId(null)}
        onUpdateDoc={handleUpdateDoc}
        onUpdateStatus={handleStatusChange}
        customDocs={customDocs}
        optionalDocs={optionalDocs}
        hiddenDocs={hiddenDocs}
        minInsuranceEur={portalSettings?.minInsuranceEur ?? 30000}
      />
    </div>
  );
}
