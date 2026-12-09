import { Suspense, lazy, useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import JumpNav from "./components/JumpNav";
import OverviewSection from "./components/OverviewSection";
import DocumentChecklist from "./components/DocumentChecklist";
import VisaFeesSection from "./components/VisaFeesSection";
import ProcessTimeline from "./components/ProcessTimeline";
import ApplicationFlow from "./components/ApplicationFlow";
import Faqs from "./components/Faqs";
import RightSidebar from "./components/RightSidebar";
import Footer from "./components/Footer";
import { FormPdfModal, SupportModal, TrackModal } from "./components/Modals";

const AdminDashboard = lazy(() => import("./components/admin/AdminDashboard"));
import {
  SCHENGEN_VISA_FEE_EUR,
  VISA_DURATIONS,
  getCategoryConfig,
  getDurationConfig,
} from "./data";
import {
  INITIAL_APPLICATIONS,
  INITIAL_PORTAL_SETTINGS,
  INITIAL_STAFF,
  INITIAL_SUPPORT_TICKETS,
  INITIAL_TRANSACTIONS,
} from "./adminData";

const DOCS_STORAGE_KEY = "tripgation-france-student-tour-docs";
const PORTAL_STATE_KEY = "tripgation-portal-state-v3";

const DEFAULT_PRICING_RULES = () =>
  VISA_DURATIONS.map((d) => ({
    ...d,
    officialFee: SCHENGEN_VISA_FEE_EUR,
  }));

const DEFAULT_OPTIONAL_DOCS = ["leave_approval", "sponsor_letter", "sponsor_bank"];

const DEFAULT_DRAFT = () => ({
  step: 1,
  submittedRef: null,
  paymentMethod: "card",
  form: {
    fullName: "",
    passportNumber: "",
    nationality: "",
    cyprusAddress: "",
    cyprusCity: "Nicosia",
    email: "",
    phone: "",
    collegeName: "",
    studentId: "",
    companyName: "",
    designation: "",
    businessName: "",
    businessRegNo: "",
    arrivalDate: "",
    isSponsored: false,
  },
  uploads: {},
  attestedDocs: {},
});

const readSavedDocs = () => {
  try {
    const saved = window.localStorage.getItem(DOCS_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const readPortalState = () => {
  try {
    const raw = window.localStorage.getItem(PORTAL_STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
};

function isAdminRoute() {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname.replace(/\/+$/, "");
  return (
    path === "/admin" ||
    path.startsWith("/admin/") ||
    window.location.hash === "#/admin"
  );
}

function computeDepartureDate(arrivalDate, durationDays) {
  if (!arrivalDate) return "";
  const dt = new Date(`${arrivalDate}T00:00:00Z`);
  if (Number.isNaN(dt.getTime())) return "";
  dt.setUTCDate(dt.getUTCDate() + Math.max(1, Number(durationDays) - 1));
  return dt.toISOString().slice(0, 10);
}

export default function App() {
  const saved = readPortalState();

  const [viewMode, setViewMode] = useState(() =>
    isAdminRoute() ? "admin" : "portal"
  );
  const [activePage, setActivePage] = useState("overview");
  const [category, setCategory] = useState("student");
  const [duration, setDuration] = useState(15);
  const [travelers, setTravelers] = useState(1);
  const [includeAddon, setIncludeAddon] = useState(true);
  const [checkedDocs, setCheckedDocs] = useState(readSavedDocs);
  const [trackOpen, setTrackOpen] = useState(false);
  const [trackRef, setTrackRef] = useState("");
  const [pdfOpen, setPdfOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  // Lifted Application Form draft so tab switches keep user progress
  const [appDraft, setAppDraft] = useState(DEFAULT_DRAFT);

  // Admin & live-synced state
  const [applications, setApplications] = useState(
    () => saved?.applications || INITIAL_APPLICATIONS
  );
  const [transactions, setTransactions] = useState(
    () => saved?.transactions || INITIAL_TRANSACTIONS
  );
  const [pricingRules, setPricingRules] = useState(
    () => saved?.pricingRules || DEFAULT_PRICING_RULES()
  );
  const [studentDiscountEnabled, setStudentDiscountEnabled] = useState(
    () => saved?.studentDiscountEnabled ?? false
  );
  const [studentDiscountEur, setStudentDiscountEur] = useState(
    () => saved?.studentDiscountEur ?? 10
  );
  const [customDocs, setCustomDocs] = useState(() => saved?.customDocs || {});
  const [optionalDocs, setOptionalDocs] = useState(
    () => saved?.optionalDocs || DEFAULT_OPTIONAL_DOCS
  );
  const [hiddenDocs, setHiddenDocs] = useState(() => saved?.hiddenDocs || []);
  const [supportTickets, setSupportTickets] = useState(
    () => saved?.supportTickets || INITIAL_SUPPORT_TICKETS
  );
  const [staffMembers, setStaffMembers] = useState(
    () => saved?.staffMembers || INITIAL_STAFF
  );
  const [portalSettings, setPortalSettings] = useState(
    () => ({ ...INITIAL_PORTAL_SETTINGS, ...(saved?.portalSettings || {}) })
  );

  useEffect(() => {
    const syncViewFromLocation = () => {
      setViewMode(isAdminRoute() ? "admin" : "portal");
    };
    window.addEventListener("popstate", syncViewFromLocation);
    window.addEventListener("hashchange", syncViewFromLocation);
    return () => {
      window.removeEventListener("popstate", syncViewFromLocation);
      window.removeEventListener("hashchange", syncViewFromLocation);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        DOCS_STORAGE_KEY,
        JSON.stringify(checkedDocs)
      );
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }, [checkedDocs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PORTAL_STATE_KEY,
        JSON.stringify({
          applications,
          transactions,
          pricingRules,
          studentDiscountEnabled,
          studentDiscountEur,
          customDocs,
          optionalDocs,
          hiddenDocs,
          supportTickets,
          staffMembers,
          portalSettings,
        })
      );
    } catch {
      // If embedded fileDataUrl exceeds quota, persist without inline data URLs
      try {
        const compactApps = applications.map((app) => ({
          ...app,
          docs: Object.fromEntries(
            Object.entries(app.docs || {}).map(([k, v]) => [
              k,
              v ? { ...v, fileDataUrl: undefined } : v,
            ])
          ),
        }));
        window.localStorage.setItem(
          PORTAL_STATE_KEY,
          JSON.stringify({
            applications: compactApps,
            transactions,
            pricingRules,
            studentDiscountEnabled,
            studentDiscountEur,
            customDocs,
            optionalDocs,
            hiddenDocs,
            supportTickets,
            staffMembers,
            portalSettings,
          })
        );
      } catch {
        // Ignore storage errors in restricted browsing contexts.
      }
    }
  }, [
    applications,
    transactions,
    pricingRules,
    studentDiscountEnabled,
    studentDiscountEur,
    customDocs,
    optionalDocs,
    hiddenDocs,
    supportTickets,
    staffMembers,
    portalSettings,
  ]);

  const toggleDoc = (id) => {
    setCheckedDocs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetDocs = () => setCheckedDocs([]);

  const selectPage = (pageId) => {
    setActivePage(pageId);
    if (pageId === "overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      requestAnimationFrame(() => {
        document
          .getElementById("subnav-tabs")
          ?.scrollIntoView({ behavior: "smooth" });
      });
    }
  };

  const openApplicationPage = () => selectPage("application");

  const handleTrackReference = (refCode) => {
    setTrackRef(refCode);
    setTrackOpen(true);
  };

  const handleAddCustomDoc = (catId, doc) => {
    setCustomDocs((prev) => ({
      ...prev,
      [catId]: [...(prev[catId] || []), doc],
    }));
  };

  const handleRemoveCustomDoc = (catId, docId) => {
    setCustomDocs((prev) => ({
      ...prev,
      [catId]: (prev[catId] || []).filter((d) => d.id !== docId),
    }));
  };

  const handleToggleOptional = (docId) => {
    setOptionalDocs((prev) =>
      prev.includes(docId)
        ? prev.filter((id) => id !== docId)
        : [...prev, docId]
    );
  };

  const handleToggleHiddenDoc = (docId) => {
    setHiddenDocs((prev) =>
      prev.includes(docId)
        ? prev.filter((id) => id !== docId)
        : [...prev, docId]
    );
  };

  const handleCreateSupportTicket = ({ name, email, message }) => {
    const existingNums = supportTickets
      .map((t) => {
        const m = String(t.id).match(/SUP-(\d+)/);
        return m ? Number(m[1]) : 0;
      })
      .filter(Boolean);
    const nextNum = (existingNums.length ? Math.max(...existingNums) : 4102) + 1;
    const newId = `SUP-${nextNum}`;
    const today = new Date().toISOString().slice(0, 10);
    setSupportTickets((prev) => [
      {
        id: newId,
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        status: "Open",
        createdAt: today,
      },
      ...prev,
    ]);
    return newId;
  };

  const handleUpdateTicketStatus = (ticketId, nextStatus) => {
    setSupportTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: nextStatus } : t))
    );
  };

  const handleResetPortalData = () => {
    setApplications(INITIAL_APPLICATIONS);
    setTransactions(INITIAL_TRANSACTIONS);
    setPricingRules(DEFAULT_PRICING_RULES());
    setStudentDiscountEnabled(false);
    setStudentDiscountEur(10);
    setCustomDocs({});
    setOptionalDocs(DEFAULT_OPTIONAL_DOCS);
    setHiddenDocs([]);
    setSupportTickets(INITIAL_SUPPORT_TICKETS);
    setStaffMembers(INITIAL_STAFF);
    setPortalSettings(INITIAL_PORTAL_SETTINGS);
  };

  const handleSubmitApplication = ({
    form,
    category: appCat,
    duration: appDur,
    travelers: appTravelers,
    fees,
    uploads,
    checklistSections,
    paymentMethod,
  }) => {
    const existingNums = applications
      .map((a) => {
        const m = String(a.id).match(/FR-2026-(\d+)/);
        return m ? Number(m[1]) : 0;
      })
      .filter(Boolean);
    const nextNum = (existingNums.length ? Math.max(...existingNums) : 1084) + 1;
    const newAppId = `FR-2026-${nextNum}`;

    const existingTxNums = transactions
      .map((t) => {
        const m = String(t.txId).match(/TXN-FR-(\d+)/);
        return m ? Number(m[1]) : 0;
      })
      .filter(Boolean);
    const nextTxNum =
      (existingTxNums.length ? Math.max(...existingTxNums) : 9048) + 1;
    const newTxId = `TXN-FR-${nextTxNum}`;

    const today = new Date().toISOString().slice(0, 10);
    const docsState = {};
    checklistSections.forEach((sec) => {
      sec.items.forEach((item) => {
        const uploadEntry = uploads[item.id] || uploads[sec.id];
        docsState[item.id] = {
          status: "Pending",
          comment: "",
          fileName: uploadEntry?.name || `${item.id}_attested.pdf`,
          uploadedByUser: Boolean(uploadEntry?.name),
          fileDataUrl: uploadEntry?.dataUrl || undefined,
        };
      });
    });

    const resolvedCat = appCat || category;
    const categoryDetails =
      resolvedCat === "student"
        ? { institution: form.collegeName, studentId: form.studentId }
        : resolvedCat === "employee"
          ? { companyName: form.companyName, designation: form.designation }
          : {
              businessName: form.businessName,
              businessRegNo: form.businessRegNo || "Pending",
            };

    const travelerCount = Math.max(1, Number(appTravelers) || 1);

    const newApp = {
      id: newAppId,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      passportNumber: form.passportNumber.trim().toUpperCase(),
      nationality: form.nationality.trim(),
      cyprusAddress: `${form.cyprusAddress.trim()}, ${form.cyprusCity}, Cyprus`,
      category: resolvedCat,
      categoryDetails,
      duration: Number(appDur),
      travelers: travelerCount,
      arrivalDate: form.arrivalDate,
      departureDate: computeDepartureDate(form.arrivalDate, appDur),
      purpose: "Tourism (Schengen Type C)",
      officialFee: fees.officialTotal,
      serviceFee: fees.serviceTotal,
      addonFee: fees.addonTotal,
      feePaid: fees.total,
      paymentStatus: "Paid",
      paymentMethod,
      status: portalSettings.autoAuditEnabled ? "Docs Under Review" : "New",
      submittedAt: today,
      docs: docsState,
    };

    const newTx = {
      txId: newTxId,
      applicationId: newAppId,
      applicantName: newApp.fullName,
      durationTier: `${appDur} Days`,
      amount: fees.total,
      officialFee: fees.officialTotal,
      serviceFee: fees.serviceTotal + fees.addonTotal,
      method: paymentMethod,
      status: "Paid",
      date: today,
    };

    setApplications((prev) => [newApp, ...prev]);
    setTransactions((prev) => [newTx, ...prev]);
    return newAppId;
  };

  const activeDurationRule = getDurationConfig(duration, pricingRules);
  const currentOfficialFee =
    activeDurationRule.officialFee !== undefined
      ? Number(activeDurationRule.officialFee)
      : SCHENGEN_VISA_FEE_EUR;
  const minInsuranceEur = Number(portalSettings.minInsuranceEur ?? 30000);

  const handleOpenAdmin = () => {
    if (!isAdminRoute()) {
      window.history.pushState({}, "", "/admin");
    }
    setViewMode("admin");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleExitAdmin = () => {
    if (isAdminRoute()) {
      window.history.pushState({}, "", "/");
    }
    setViewMode("portal");
  };

  if (viewMode === "admin") {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm font-semibold text-slate-600">
            Loading Admin Panel...
          </div>
        }
      >
        <AdminDashboard
          onExitAdmin={handleExitAdmin}
          applications={applications}
          setApplications={setApplications}
          transactions={transactions}
          setTransactions={setTransactions}
          pricingRules={pricingRules}
          setPricingRules={setPricingRules}
          studentDiscountEnabled={studentDiscountEnabled}
          setStudentDiscountEnabled={setStudentDiscountEnabled}
          studentDiscountEur={studentDiscountEur}
          setStudentDiscountEur={setStudentDiscountEur}
          customDocs={customDocs}
          onAddCustomDoc={handleAddCustomDoc}
          onRemoveCustomDoc={handleRemoveCustomDoc}
          optionalDocs={optionalDocs}
          onToggleOptional={handleToggleOptional}
          hiddenDocs={hiddenDocs}
          onToggleHiddenDoc={handleToggleHiddenDoc}
          supportTickets={supportTickets}
          onUpdateTicketStatus={handleUpdateTicketStatus}
          staffMembers={staffMembers}
          setStaffMembers={setStaffMembers}
          portalSettings={portalSettings}
          setPortalSettings={setPortalSettings}
          onResetPortalData={handleResetPortalData}
        />
      </Suspense>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FBFCFF]">
      <Header
        activePage={activePage}
        onSelectPage={selectPage}
        onOpenTrack={() => {
          setTrackRef("");
          setTrackOpen(true);
        }}
        onOpenApply={openApplicationPage}
        onOpenSupport={() => setSupportOpen(true)}
        onOpenAdmin={handleOpenAdmin}
      />

      <Hero
        category={category}
        onCategoryChange={setCategory}
        duration={duration}
        onDurationChange={setDuration}
        officialFee={currentOfficialFee}
        processingEstimate={portalSettings.processingEstimate}
        minInsuranceEur={minInsuranceEur}
      />

      <JumpNav
        activePage={activePage}
        onSelectPage={selectPage}
        onOpenTrack={() => {
          setTrackRef("");
          setTrackOpen(true);
        }}
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-10 lg:pb-[54px] lg:pt-10">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0">
            {activePage === "overview" && (
              <OverviewSection
                onSelectPage={selectPage}
                onOpenTrack={() => {
                  setTrackRef("");
                  setTrackOpen(true);
                }}
                processingEstimate={portalSettings.processingEstimate}
                minInsuranceEur={minInsuranceEur}
              />
            )}

            {activePage === "documents" && (
              <DocumentChecklist
                category={category}
                onCategoryChange={setCategory}
                duration={duration}
                onDurationChange={setDuration}
                checkedDocs={checkedDocs}
                onToggleDoc={toggleDoc}
                onResetDocs={resetDocs}
                onFillOnline={openApplicationPage}
                onDownloadForm={() => setPdfOpen(true)}
                customDocs={customDocs}
                optionalDocs={optionalDocs}
                hiddenDocs={hiddenDocs}
                minInsuranceEur={minInsuranceEur}
              />
            )}

            {activePage === "process" && (
              <ProcessTimeline
                processingEstimate={portalSettings.processingEstimate}
                minInsuranceEur={minInsuranceEur}
              />
            )}

            {activePage === "fees" && (
              <VisaFeesSection
                selectedDuration={duration}
                onSelectDuration={setDuration}
                onApply={openApplicationPage}
                category={category}
                pricingRules={pricingRules}
                studentDiscountEnabled={studentDiscountEnabled}
                studentDiscountEur={studentDiscountEur}
                minInsuranceEur={minInsuranceEur}
              />
            )}

            {activePage === "application" && (
              <ApplicationFlow
                category={category}
                setCategory={setCategory}
                duration={duration}
                setDuration={setDuration}
                travelers={travelers}
                setTravelers={setTravelers}
                includeAddon={includeAddon}
                setIncludeAddon={setIncludeAddon}
                onTrackReference={handleTrackReference}
                pricingRules={pricingRules}
                studentDiscountEnabled={studentDiscountEnabled}
                studentDiscountEur={studentDiscountEur}
                customDocs={customDocs}
                optionalDocs={optionalDocs}
                hiddenDocs={hiddenDocs}
                minInsuranceEur={minInsuranceEur}
                onSubmitApplication={handleSubmitApplication}
                draft={appDraft}
                setDraft={setAppDraft}
              />
            )}

            {activePage === "faqs" && (
              <Faqs
                onApply={openApplicationPage}
                onOpenTrack={() => {
                  setTrackRef("");
                  setTrackOpen(true);
                }}
                officialFee={currentOfficialFee}
                processingEstimate={portalSettings.processingEstimate}
                minInsuranceEur={minInsuranceEur}
              />
            )}
          </div>

          <RightSidebar
            category={category}
            duration={duration}
            onStartApplication={openApplicationPage}
            onOpenTrack={() => {
              setTrackRef("");
              setTrackOpen(true);
            }}
            officialFee={currentOfficialFee}
            processingEstimate={portalSettings.processingEstimate}
            minInsuranceEur={minInsuranceEur}
          />
        </div>
      </main>

      <Footer
        onSelectPage={selectPage}
        onOpenTrack={() => {
          setTrackRef("");
          setTrackOpen(true);
        }}
        onOpenApply={openApplicationPage}
        onOpenSupport={() => setSupportOpen(true)}
        supportEmail={portalSettings.supportEmail}
      />

      <TrackModal
        open={trackOpen}
        onClose={() => setTrackOpen(false)}
        initialRef={trackRef}
        applications={applications}
        processingEstimate={portalSettings.processingEstimate}
      />

      <SupportModal
        open={supportOpen}
        onClose={() => setSupportOpen(false)}
        supportEmail={portalSettings.supportEmail}
        supportPhone={portalSettings.supportPhone}
        vfsLocation={portalSettings.vfsLocation}
        onOpenTrack={() => {
          setTrackRef("");
          setTrackOpen(true);
        }}
        onOpenApply={openApplicationPage}
        onSubmitInquiry={handleCreateSupportTicket}
      />

      <FormPdfModal
        open={pdfOpen}
        onClose={() => setPdfOpen(false)}
        categoryLabel={getCategoryConfig(category).label}
        duration={duration}
      />
    </div>
  );
}
