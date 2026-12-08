import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  FileUp,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import {
  APPLICANT_CATEGORIES,
  VISA_DURATIONS,
  buildChecklistSections,
  computeFees,
  formatEUR,
  getCategoryConfig,
} from "../data";

const STEPS = [
  { id: 1, title: "Applicant & Trip Details" },
  { id: 2, title: "Documents & Upload" },
  { id: 3, title: "Fee Summary & Checkout" },
];

const PAYMENT_METHODS = [
  {
    id: "card",
    label: "Credit / Debit Card",
    sub: "Visa, Mastercard, Revolut",
    icon: CreditCard,
  },
  {
    id: "wallet",
    label: "Apple Pay / Google Pay",
    sub: "Instant mobile checkout",
    icon: Smartphone,
  },
  {
    id: "bank",
    label: "Bank Transfer",
    sub: "SEPA / Cyprus IBAN",
    icon: Building2,
  },
];

export default function ApplicationFlow({
  category,
  setCategory,
  duration,
  setDuration,
  travelers,
  setTravelers,
  includeAddon,
  setIncludeAddon,
  onTrackReference,
  pricingRules = VISA_DURATIONS,
  studentDiscountEnabled = false,
  studentDiscountEur = 0,
  customDocs = {},
  optionalDocs = [],
  hiddenDocs = [],
  minInsuranceEur = 30000,
  onSubmitApplication,
  draft,
  setDraft,
}) {
  const [localStep, setLocalStep] = useState(1);
  const [localSubmittedRef, setLocalSubmittedRef] = useState(null);
  const [error, setError] = useState("");
  const [localPaymentMethod, setLocalPaymentMethod] = useState("card");

  const [localForm, setLocalForm] = useState({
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
    arcNumber: "",
    arrivalDate: "",
  });

  const [localUploads, setLocalUploads] = useState({});
  const [localAttestedGroups, setLocalAttestedGroups] = useState({
    personal: false,
    category: false,
    financial: false,
    travel: false,
  });

  const [cardDetails, setCardDetails] = useState({
    holder: "",
    number: "",
    expiry: "",
    cvc: "",
  });

  const step = draft ? draft.step : localStep;
  const setStep = (val) =>
    setDraft
      ? setDraft((p) => ({
          ...p,
          step: typeof val === "function" ? val(p.step) : val,
        }))
      : setLocalStep(val);

  const submittedRef = draft ? draft.submittedRef : localSubmittedRef;
  const setSubmittedRef = (val) =>
    setDraft
      ? setDraft((p) => ({ ...p, submittedRef: val }))
      : setLocalSubmittedRef(val);

  const paymentMethod = draft ? draft.paymentMethod : localPaymentMethod;
  const setPaymentMethod = (val) =>
    setDraft
      ? setDraft((p) => ({ ...p, paymentMethod: val }))
      : setLocalPaymentMethod(val);

  const form = draft ? draft.form : localForm;
  const setForm = (updater) =>
    setDraft
      ? setDraft((p) => ({
          ...p,
          form: typeof updater === "function" ? updater(p.form) : updater,
        }))
      : setLocalForm(updater);

  const uploads = draft ? draft.uploads : localUploads;
  const setUploads = (updater) =>
    setDraft
      ? setDraft((p) => ({
          ...p,
          uploads: typeof updater === "function" ? updater(p.uploads) : updater,
        }))
      : setLocalUploads(updater);

  const attestedGroups = draft ? draft.attestedGroups : localAttestedGroups;
  const setAttestedGroups = (updater) =>
    setDraft
      ? setDraft((p) => ({
          ...p,
          attestedGroups:
            typeof updater === "function" ? updater(p.attestedGroups) : updater,
        }))
      : setLocalAttestedGroups(updater);

  const activePricing =
    Array.isArray(pricingRules) && pricingRules.length
      ? pricingRules
      : VISA_DURATIONS;

  const fees = useMemo(
    () =>
      computeFees({
        duration,
        travelers,
        includeAddon,
        category,
        pricingRules: activePricing,
        studentDiscountEnabled,
        studentDiscountEur,
      }),
    [
      duration,
      travelers,
      includeAddon,
      category,
      activePricing,
      studentDiscountEnabled,
      studentDiscountEur,
    ]
  );

  const checklistSections = useMemo(
    () =>
      buildChecklistSections(
        category,
        duration,
        customDocs,
        optionalDocs,
        hiddenDocs,
        minInsuranceEur
      ),
    [category, duration, customDocs, optionalDocs, hiddenDocs, minInsuranceEur]
  );

  const categoryConfig = getCategoryConfig(category);

  const updateField = (key, value) => {
    setError("");
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFileChange = (groupId, fileList) => {
    const file = fileList?.[0];
    if (!file) return;
    const baseEntry = {
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      dataUrl: null,
    };
    setUploads((prev) => ({ ...prev, [groupId]: baseEntry }));
    setAttestedGroups((prev) => ({ ...prev, [groupId]: true }));

    if (file.size <= 512 * 1024 && typeof FileReader !== "undefined") {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setUploads((prev) => ({
            ...prev,
            [groupId]: { ...baseEntry, dataUrl: reader.result },
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleAttest = (groupId) => {
    setError("");
    setAttestedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const handleNextFromStep1 = (event) => {
    event.preventDefault();
    if (
      !form.fullName.trim() ||
      !form.passportNumber.trim() ||
      !form.nationality.trim() ||
      !form.cyprusAddress.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.arrivalDate
    ) {
      setError("Please complete all required applicant and Cyprus address fields.");
      return;
    }
    if (
      category === "student" &&
      (!form.collegeName.trim() || !form.studentId.trim())
    ) {
      setError("Please enter your Cyprus College / Institute Name and Student ID.");
      return;
    }
    if (
      category === "employee" &&
      (!form.companyName.trim() || !form.designation.trim())
    ) {
      setError("Please enter your Company Name and Designation.");
      return;
    }
    if (category === "self_employed" && !form.businessName.trim()) {
      setError("Please enter your Registered Business Name.");
      return;
    }
    setError("");
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    const allConfirmed = checklistSections.every(
      (sec) =>
        sec.items.every((i) => i.optional) ||
        attestedGroups[sec.id] ||
        uploads[sec.id]
    );
    if (!allConfirmed) {
      setError(
        "Please upload a file or confirm self-attestation for all mandatory document categories."
      );
      return;
    }
    setError("");
    setStep(3);
  };

  const handleCompletePayment = (event) => {
    event.preventDefault();
    if (paymentMethod === "card") {
      if (
        !cardDetails.holder.trim() ||
        cardDetails.number.replace(/\s/g, "").length < 12 ||
        !/^\d{2}\/\d{2}$/.test(cardDetails.expiry.trim()) ||
        !/^\d{3,4}$/.test(cardDetails.cvc.trim())
      ) {
        setError(
          "Please enter valid card details (12+ digits, MM/YY expiry, 3–4 digit CVC)."
        );
        return;
      }
    }
    setError("");
    const paymentLabel =
      PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label || "Card";
    const generatedId = onSubmitApplication
      ? onSubmitApplication({
          form,
          category,
          duration,
          travelers,
          includeAddon,
          fees,
          uploads,
          checklistSections,
          paymentMethod: paymentLabel,
        })
      : `FR-2026-${Math.floor(1085 + Math.random() * 900)}`;

    setSubmittedRef({
      refCode: generatedId,
      applicantName: form.fullName,
      categoryLabel: categoryConfig.label,
      durationLabel: `${duration} Days`,
      cyprusAddress: `${form.cyprusAddress}, ${form.cyprusCity}, Cyprus`,
      travelers,
      totalPaid: fees.total,
      paymentMethod: paymentLabel,
      submittedAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    });
  };

  const resetApplication = () => {
    setSubmittedRef(null);
    setStep(1);
    setError("");
  };

  return (
    <section id="application" className="space-y-5">
      <SectionHeader
        eyebrow="Apply Online"
        title="France Tourist Visa Application Form"
        subtitle="Complete your Schengen Short-Stay (Type C) application from Cyprus, upload or confirm your documents, and submit payment."
      />

      <div className="mt-5 overflow-hidden rounded-2xl border border-[#E3E8F2] bg-white shadow-sm">
        {submittedRef ? (
          <div className="p-6 sm:p-8">
            <div className="mx-auto max-w-xl text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-[#189C56] ring-1 ring-emerald-200">
                <CheckCircle2 size={28} />
              </span>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#189C56]">
                Application Submitted &amp; Fee Paid
              </p>
              <h3 className="mt-1.5 font-display text-[22px] font-extrabold text-[#0F2454]">
                France Tourist Visa Reference Receipt
              </h3>
              <p className="mt-2 text-[13px] text-[#5B667A]">
                Your application dossier is queued for Cyprus document audit and
                VFS Nicosia scheduling.
              </p>

              <div className="mt-5 rounded-2xl border border-[#E3E8F2] bg-[#F8FAFC] p-4 text-left sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3E8F2] pb-3">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#5B667A]">
                      Reference Number
                    </p>
                    <p className="font-display text-[18px] font-extrabold tabular-nums text-[#1745C8]">
                      {submittedRef.refCode}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-[#189C56]">
                    <Sparkles size={12} />
                    Confirmed · {submittedRef.submittedAt}
                  </span>
                </div>

                <dl className="mt-3.5 grid gap-2.5 text-[12.5px] sm:grid-cols-2">
                  <div>
                    <dt className="text-[#5B667A]">Applicant</dt>
                    <dd className="font-bold text-[#0F2454]">
                      {submittedRef.applicantName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5B667A]">Category &amp; Stay</dt>
                    <dd className="font-bold text-[#0F2454]">
                      {submittedRef.categoryLabel} · {submittedRef.durationLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5B667A]">Cyprus Address</dt>
                    <dd className="font-bold text-[#0F2454]">
                      {submittedRef.cyprusAddress}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5B667A]">
                      Total Paid ({submittedRef.paymentMethod})
                    </dt>
                    <dd className="font-display text-[15px] font-extrabold tabular-nums text-[#189C56]">
                      {formatEUR(submittedRef.totalPaid)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onTrackReference(submittedRef.refCode)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#EF1F3A] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#D91630]"
                >
                  Track Application Status
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={resetApplication}
                  className="rounded-xl border border-[#E3E8F2] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0F2454] transition hover:bg-slate-50"
                >
                  Start Another Application
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="border-b border-[#E3E8F2] bg-[#F8FAFC] px-4 py-4 sm:px-6">
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {STEPS.map((item) => {
                  const active = step === item.id;
                  const done = step > item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (item.id < step) setStep(item.id);
                      }}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                        active
                          ? "border-[#EF1F3A] bg-white shadow-sm"
                          : done
                            ? "border-emerald-200 bg-emerald-50/60"
                            : "border-[#E3E8F2] bg-white/70 opacity-75"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                          done
                            ? "bg-[#189C56] text-white"
                            : active
                              ? "bg-[#EF1F3A] text-white"
                              : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {done ? <Check size={12} strokeWidth={3} /> : item.id}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#5B667A]">
                          Step {item.id}
                        </span>
                        <span className="block truncate text-[11.5px] font-bold text-[#0F2454] sm:text-[12px]">
                          {item.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 sm:p-6">
              {error && (
                <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12px] font-medium text-rose-700">
                  {error}
                </div>
              )}

              {step === 1 && (
                <form onSubmit={handleNextFromStep1} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-[12px] font-semibold text-[#0F2454]">
                        Full Name (as per passport) *
                      </span>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => updateField("fullName", e.target.value)}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3.5 py-2.5 text-[13px] text-[#0F2454] placeholder:text-slate-400 focus:border-[#1745C8] focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[12px] font-semibold text-[#0F2454]">
                        Passport Number *
                      </span>
                      <input
                        type="text"
                        value={form.passportNumber}
                        onChange={(e) =>
                          updateField(
                            "passportNumber",
                            e.target.value.toUpperCase()
                          )
                        }
                        placeholder="e.g. Z4829104"
                        className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3.5 py-2.5 text-[13px] uppercase text-[#0F2454] placeholder:normal-case placeholder:text-slate-400 focus:border-[#1745C8] focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[12px] font-semibold text-[#0F2454]">
                        Nationality *
                      </span>
                      <input
                        type="text"
                        value={form.nationality}
                        onChange={(e) =>
                          updateField("nationality", e.target.value)
                        }
                        placeholder="e.g. Indian / Pakistani / Nigerian"
                        className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3.5 py-2.5 text-[13px] text-[#0F2454] placeholder:text-slate-400 focus:border-[#1745C8] focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[12px] font-semibold text-[#0F2454]">
                        Cyprus City *
                      </span>
                      <select
                        value={form.cyprusCity}
                        onChange={(e) =>
                          updateField("cyprusCity", e.target.value)
                        }
                        className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3.5 py-2.5 text-[13px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
                      >
                        <option value="Nicosia">Nicosia</option>
                        <option value="Limassol">Limassol</option>
                        <option value="Larnaca">Larnaca</option>
                        <option value="Paphos">Paphos</option>
                        <option value="Famagusta">Famagusta</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1 block text-[12px] font-semibold text-[#0F2454]">
                      Residential Address in Cyprus *
                    </span>
                    <input
                      type="text"
                      value={form.cyprusAddress}
                      onChange={(e) =>
                        updateField("cyprusAddress", e.target.value)
                      }
                      placeholder="Street, Apartment No., Postal Code (e.g. 28 Makariou Ave, Apt 4B, 1065)"
                      className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3.5 py-2.5 text-[13px] text-[#0F2454] placeholder:text-slate-400 focus:border-[#1745C8] focus:outline-none"
                    />
                  </label>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-[12px] font-semibold text-[#0F2454]">
                        Email Address *
                      </span>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="applicant@example.com"
                        className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3.5 py-2.5 text-[13px] text-[#0F2454] placeholder:text-slate-400 focus:border-[#1745C8] focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[12px] font-semibold text-[#0F2454]">
                        Cyprus Phone / WhatsApp *
                      </span>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="+357 99 123 456"
                        className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3.5 py-2.5 text-[13px] text-[#0F2454] placeholder:text-slate-400 focus:border-[#1745C8] focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="rounded-xl border border-[#E3E8F2] bg-[#F8FAFC] p-4">
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#5B667A]">
                      Applicant Category &amp; Conditional Details
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {APPLICANT_CATEGORIES.map((item) => {
                        const active = category === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setCategory(item.id)}
                            className={`rounded-lg border px-2.5 py-2 text-[12px] font-bold transition ${
                              active
                                ? "border-[#EF1F3A] bg-[#EF1F3A] text-white shadow-sm"
                                : "border-[#E3E8F2] bg-white text-[#0F2454] hover:border-slate-300"
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>

                    {category === "student" && (
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <label className="block">
                          <span className="mb-1 block text-[11.5px] font-semibold text-[#0F2454]">
                            College / University Name in Cyprus *
                          </span>
                          <input
                            type="text"
                            value={form.collegeName}
                            onChange={(e) =>
                              updateField("collegeName", e.target.value)
                            }
                            placeholder="e.g. University of Nicosia"
                            className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3 py-2 text-[12.5px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="mb-1 block text-[11.5px] font-semibold text-[#0F2454]">
                            Student ID Number *
                          </span>
                          <input
                            type="text"
                            value={form.studentId}
                            onChange={(e) =>
                              updateField("studentId", e.target.value)
                            }
                            placeholder="e.g. U24N1092"
                            className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3 py-2 text-[12.5px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
                          />
                        </label>
                      </div>
                    )}

                    {category === "employee" && (
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <label className="block">
                          <span className="mb-1 block text-[11.5px] font-semibold text-[#0F2454]">
                            Company Name in Cyprus *
                          </span>
                          <input
                            type="text"
                            value={form.companyName}
                            onChange={(e) =>
                              updateField("companyName", e.target.value)
                            }
                            placeholder="e.g. Cyprus Tech Ltd"
                            className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3 py-2 text-[12.5px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="mb-1 block text-[11.5px] font-semibold text-[#0F2454]">
                            Designation / Job Title *
                          </span>
                          <input
                            type="text"
                            value={form.designation}
                            onChange={(e) =>
                              updateField("designation", e.target.value)
                            }
                            placeholder="e.g. Software Engineer"
                            className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3 py-2 text-[12.5px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
                          />
                        </label>
                      </div>
                    )}

                    {category === "self_employed" && (
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <label className="block">
                          <span className="mb-1 block text-[11.5px] font-semibold text-[#0F2454]">
                            Registered Business Name *
                          </span>
                          <input
                            type="text"
                            value={form.businessName}
                            onChange={(e) =>
                              updateField("businessName", e.target.value)
                            }
                            placeholder="e.g. Mediterranean Consulting CY"
                            className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3 py-2 text-[12.5px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="mb-1 block text-[11.5px] font-semibold text-[#0F2454]">
                            Registration / VAT Number
                          </span>
                          <input
                            type="text"
                            value={form.businessRegNo}
                            onChange={(e) =>
                              updateField("businessRegNo", e.target.value)
                            }
                            placeholder="e.g. HE 419280"
                            className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3 py-2 text-[12.5px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
                          />
                        </label>
                      </div>
                    )}

                    {category === "other" && (
                      <div className="mt-3">
                        <label className="block">
                          <span className="mb-1 block text-[11.5px] font-semibold text-[#0F2454]">
                            Cyprus Residence Permit / ARC Number
                          </span>
                          <input
                            type="text"
                            value={form.arcNumber}
                            onChange={(e) =>
                              updateField("arcNumber", e.target.value)
                            }
                            placeholder="e.g. ARC 1234567"
                            className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3 py-2 text-[12.5px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
                          />
                        </label>
                      </div>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <span className="mb-1 block text-[12px] font-semibold text-[#0F2454]">
                        Purpose of Visit
                      </span>
                      <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-[13px] font-bold text-[#189C56]">
                        <span>Tourism (Type C)</span>
                        <Lock size={13} />
                      </div>
                    </div>

                    <label className="block">
                      <span className="mb-1 block text-[12px] font-semibold text-[#0F2454]">
                        Intended Arrival Date *
                      </span>
                      <input
                        type="date"
                        value={form.arrivalDate}
                        onChange={(e) =>
                          updateField("arrivalDate", e.target.value)
                        }
                        className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3.5 py-2.5 text-[13px] text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[12px] font-semibold text-[#0F2454]">
                        Type of Visa Duration
                      </span>
                      <select
                        value={duration}
                        onChange={(e) => setDuration(Number(e.target.value))}
                        className="w-full rounded-xl border border-[#E3E8F2] bg-white px-3.5 py-2.5 text-[13px] font-semibold text-[#0F2454] focus:border-[#1745C8] focus:outline-none"
                      >
                        {activePricing.map((d) => (
                          <option key={d.days} value={d.days}>
                            {d.label} ({d.subtitle})
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#EF1F3A] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#D91630]"
                    >
                      Continue to Document Confirmation
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </form>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <p className="text-[12.5px] text-[#5B667A]">
                    Upload PDF/JPG scans or confirm self-attestation for each of
                    the 4 required France Tourist Visa document groups.
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {checklistSections.map((sec) => {
                      const uploaded = uploads[sec.id];
                      const confirmed = attestedGroups[sec.id];
                      return (
                        <div
                          key={sec.id}
                          className={`rounded-xl border p-4 transition ${
                            confirmed || uploaded
                              ? "border-emerald-200 bg-emerald-50/40"
                              : "border-[#E3E8F2] bg-[#F8FAFC]"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-[13px] font-bold text-[#0F2454]">
                                {sec.number}. {sec.title}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#5B667A]">
                                {sec.items.filter((i) => !i.optional).length} mandatory
                                {sec.items.some((i) => i.optional)
                                  ? ` · ${sec.items.filter((i) => i.optional).length} optional`
                                  : ""}
                              </p>
                            </div>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                confirmed || uploaded
                                  ? "bg-emerald-100 text-[#189C56]"
                                  : "bg-slate-200 text-[#5B667A]"
                              }`}
                            >
                              {uploaded
                                ? "Uploaded"
                                : confirmed
                                  ? "Confirmed"
                                  : "Pending"}
                            </span>
                          </div>

                          <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white px-3 py-2.5 text-[11.5px] font-medium text-[#5B667A] transition hover:border-[#1745C8] hover:text-[#1745C8]">
                            {uploaded ? (
                              <>
                                <FileUp size={14} className="text-[#189C56]" />
                                <span className="truncate font-semibold text-[#0F2454]">
                                  {uploaded.name} ({uploaded.sizeKb} KB)
                                </span>
                              </>
                            ) : (
                              <>
                                <UploadCloud
                                  size={14}
                                  className="text-[#1745C8]"
                                />
                                <span>Upload PDF / Scan (optional)</span>
                              </>
                            )}
                            <input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png"
                              className="hidden"
                              onChange={(e) =>
                                handleFileChange(sec.id, e.target.files)
                              }
                            />
                          </label>

                          <button
                            type="button"
                            onClick={() => toggleAttest(sec.id)}
                            className="mt-2.5 flex w-full items-center gap-2 text-left text-[11.5px] font-medium text-[#0F2454]"
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                confirmed
                                  ? "border-[#189C56] bg-[#189C56] text-white"
                                  : "border-slate-300 bg-white"
                              }`}
                            >
                              {confirmed && <Check size={11} strokeWidth={3} />}
                            </span>
                            I confirm all {sec.shortTitle} documents are ready
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E3E8F2] bg-white px-4 py-2.5 text-[12.5px] font-semibold text-[#0F2454] transition hover:bg-slate-50"
                    >
                      <ArrowLeft size={14} />
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handleNextFromStep2}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#EF1F3A] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#D91630]"
                    >
                      Proceed to Payment Summary
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleCompletePayment} className="space-y-5">
                  <div className="rounded-xl border border-[#E3E8F2] bg-[#F8FAFC] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E8F2] pb-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B667A]">
                          France Tourist Visa Summary
                        </p>
                        <p className="mt-0.5 text-[14px] font-extrabold text-[#0F2454]">
                          {categoryConfig.label} · {duration} Days Stay
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11.5px] font-semibold text-[#5B667A]">
                          Applicants:
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setTravelers((c) => Math.max(1, c - 1))
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E3E8F2] bg-white text-[#0F2454]"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-5 text-center font-bold tabular-nums text-[#0F2454]">
                          {travelers}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setTravelers((c) => Math.min(6, c + 1))
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E3E8F2] bg-white text-[#0F2454]"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 space-y-2 text-[12.5px]">
                      <div className="flex justify-between text-[#5B667A]">
                        <span>
                          Official Schengen Visa Fee ({travelers} ×{" "}
                          {formatEUR(fees.officialFeePerPerson)})
                        </span>
                        <span className="font-bold tabular-nums text-[#0F2454]">
                          {formatEUR(fees.officialTotal)}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#5B667A]">
                        <span>
                          Service &amp; Document Verification ({duration} Days)
                        </span>
                        <span className="font-bold tabular-nums text-[#0F2454]">
                          {formatEUR(fees.serviceTotal)}
                        </span>
                      </div>
                      {fees.discountTotal > 0 && (
                        <div className="flex justify-between text-[#189C56]">
                          <span>
                            Cyprus Student Service Discount ({travelers} ×{" "}
                            {formatEUR(fees.discountPerPerson)})
                          </span>
                          <span className="font-bold tabular-nums">
                            -{formatEUR(fees.discountTotal)}
                          </span>
                        </div>
                      )}
                      <label className="flex cursor-pointer items-center justify-between pt-1 text-[#0F2454]">
                        <span className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={includeAddon}
                            onChange={(e) => setIncludeAddon(e.target.checked)}
                            className="h-4 w-4 rounded accent-[#189C56]"
                          />
                          <span className="font-medium">
                            Add {duration}-Day Itinerary &amp;{" "}
                            {formatEUR(minInsuranceEur)} Insurance Pack
                          </span>
                        </span>
                        <span className="font-bold tabular-nums text-[#189C56]">
                          {includeAddon
                            ? formatEUR(fees.addonTotal)
                            : `Optional (+${formatEUR(fees.duration.addonFee)}/person)`}
                        </span>
                      </label>

                      <div className="flex items-center justify-between border-t border-[#E3E8F2] pt-2.5">
                        <span className="text-[13.5px] font-bold text-[#0F2454]">
                          Total Payable
                        </span>
                        <span className="font-display text-[22px] font-extrabold tabular-nums text-[#EF1F3A]">
                          {formatEUR(fees.total)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-[12px] font-bold text-[#0F2454]">
                      Select Payment Method
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      {PAYMENT_METHODS.map((method) => {
                        const active = paymentMethod === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => {
                              setError("");
                              setPaymentMethod(method.id);
                            }}
                            className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                              active
                                ? "border-[#EF1F3A] bg-[#FFF3F5] ring-1 ring-[#EF1F3A]"
                                : "border-[#E3E8F2] bg-white hover:border-slate-300"
                            }`}
                          >
                            <method.icon
                              size={16}
                              className={
                                active ? "text-[#EF1F3A]" : "text-[#5B667A]"
                              }
                            />
                            <div>
                              <p className="text-[12px] font-bold text-[#0F2454]">
                                {method.label}
                              </p>
                              <p className="text-[10.5px] text-[#5B667A]">
                                {method.sub}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {paymentMethod === "card" && (
                    <div className="grid gap-3 rounded-xl border border-[#E3E8F2] bg-white p-4 sm:grid-cols-2">
                      <label className="block sm:col-span-2">
                        <span className="mb-1 block text-[11.5px] font-semibold text-[#0F2454]">
                          Cardholder Name *
                        </span>
                        <input
                          type="text"
                          value={cardDetails.holder}
                          onChange={(e) =>
                            setCardDetails((p) => ({
                              ...p,
                              holder: e.target.value,
                            }))
                          }
                          placeholder="Name on card"
                          className="w-full rounded-xl border border-[#E3E8F2] px-3 py-2 text-[13px] focus:border-[#1745C8] focus:outline-none"
                        />
                      </label>
                      <label className="block sm:col-span-2">
                        <span className="mb-1 block text-[11.5px] font-semibold text-[#0F2454]">
                          Card Number *
                        </span>
                        <input
                          type="text"
                          value={cardDetails.number}
                          onChange={(e) =>
                            setCardDetails((p) => ({
                              ...p,
                              number: e.target.value,
                            }))
                          }
                          placeholder="4242 4242 4242 4242"
                          className="w-full rounded-xl border border-[#E3E8F2] px-3 py-2 text-[13px] tabular-nums focus:border-[#1745C8] focus:outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1 block text-[11.5px] font-semibold text-[#0F2454]">
                          Expiry (MM/YY) *
                        </span>
                        <input
                          type="text"
                          value={cardDetails.expiry}
                          onChange={(e) =>
                            setCardDetails((p) => ({
                              ...p,
                              expiry: e.target.value,
                            }))
                          }
                          placeholder="08/29"
                          className="w-full rounded-xl border border-[#E3E8F2] px-3 py-2 text-[13px] tabular-nums focus:border-[#1745C8] focus:outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1 block text-[11.5px] font-semibold text-[#0F2454]">
                          CVC *
                        </span>
                        <input
                          type="text"
                          value={cardDetails.cvc}
                          onChange={(e) =>
                            setCardDetails((p) => ({
                              ...p,
                              cvc: e.target.value,
                            }))
                          }
                          placeholder="123"
                          className="w-full rounded-xl border border-[#E3E8F2] px-3 py-2 text-[13px] tabular-nums focus:border-[#1745C8] focus:outline-none"
                        />
                      </label>
                    </div>
                  )}

                  {paymentMethod === "wallet" && (
                    <div className="rounded-xl border border-[#E3E8F2] bg-[#F8FAFC] p-4 text-[12.5px] text-[#5B667A]">
                      Express checkout with Apple Pay or Google Pay will
                      authorize{" "}
                      <strong className="font-bold text-[#0F2454]">
                        {formatEUR(fees.total)}
                      </strong>{" "}
                      upon confirmation.
                    </div>
                  )}

                  {paymentMethod === "bank" && (
                    <div className="rounded-xl border border-[#E3E8F2] bg-[#F8FAFC] p-4 text-[12px] text-[#5B667A]">
                      <p className="font-bold text-[#0F2454]">
                        Cyprus SEPA / IBAN Transfer Instructions
                      </p>
                      <p className="mt-1">
                        IBAN:{" "}
                        <span className="font-mono font-semibold text-[#0F2454]">
                          CY17 0020 0195 0000 3570 1234 5678
                        </span>{" "}
                        · Reference: Your Passport Number
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E3E8F2] bg-white px-4 py-2.5 text-[12.5px] font-semibold text-[#0F2454] transition hover:bg-slate-50"
                    >
                      <ArrowLeft size={14} />
                      Back
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#EF1F3A] px-6 py-3 text-[13.5px] font-bold text-white shadow-sm transition hover:bg-[#D91630]"
                    >
                      <ShieldCheck size={16} />
                      Confirm &amp; Pay {formatEUR(fees.total)}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
