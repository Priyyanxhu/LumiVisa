export const APPLICANT_CATEGORIES = [
  {
    id: "student",
    label: "Student",
    shortLabel: "Student",
    badge: "Cyprus College / Uni",
    description: "Enrolled at a university or college in Cyprus",
  },
  {
    id: "employee",
    label: "Employee",
    shortLabel: "Employee",
    badge: "Salaried",
    description: "Employed full-time or part-time in Cyprus",
  },
  {
    id: "self_employed",
    label: "Self-Employed",
    shortLabel: "Self-Employed",
    badge: "Business Owner",
    description: "Registered business owner or freelancer in Cyprus",
  },
  {
    id: "other",
    label: "Other",
    shortLabel: "Other",
    badge: "Resident / Dependent",
    description: "Retiree, homemaker, or dependent resident in Cyprus",
  },
];

export const VISA_DURATIONS = [
  {
    days: 15,
    label: "15 Days",
    subtitle: "Short city break",
    entryType: "Single Entry",
    serviceFee: 45,
    addonFee: 29,
  },
  {
    days: 30,
    label: "30 Days",
    subtitle: "Standard holiday",
    entryType: "Single / Multiple",
    serviceFee: 55,
    addonFee: 39,
  },
  {
    days: 60,
    label: "60 Days",
    subtitle: "Extended tour",
    entryType: "Multiple Entry",
    serviceFee: 69,
    addonFee: 49,
  },
  {
    days: 90,
    label: "90 Days",
    subtitle: "Max Schengen stay",
    entryType: "Multiple Entry",
    serviceFee: 79,
    addonFee: 59,
  },
];

export const SCHENGEN_VISA_FEE_EUR = 90;

export function formatEUR(amount) {
  return `€${Number(amount || 0).toLocaleString("en-IE")}`;
}

export function getDurationConfig(days, pricingRules = VISA_DURATIONS) {
  const source =
    Array.isArray(pricingRules) && pricingRules.length
      ? pricingRules
      : VISA_DURATIONS;
  return (
    source.find((item) => item.days === Number(days)) || source[0]
  );
}

export function getCategoryConfig(categoryId) {
  return (
    APPLICANT_CATEGORIES.find((item) => item.id === categoryId) ||
    APPLICANT_CATEGORIES[0]
  );
}

export function computeFees({
  duration = 15,
  travelers = 1,
  includeAddon = true,
  category = "student",
  pricingRules = VISA_DURATIONS,
  studentDiscountEnabled = false,
  studentDiscountEur = 0,
}) {
  const dur = getDurationConfig(duration, pricingRules);
  const count = Math.max(1, Math.min(6, Number(travelers) || 1));

  const officialFeePerPerson =
    dur.officialFee !== undefined ? Number(dur.officialFee) : SCHENGEN_VISA_FEE_EUR;
  const rawServiceFeePerPerson = Number(dur.serviceFee) || 0;
  const discountPerPerson =
    studentDiscountEnabled && category === "student"
      ? Math.min(rawServiceFeePerPerson, Math.max(0, Number(studentDiscountEur) || 0))
      : 0;
  const serviceFeePerPerson = rawServiceFeePerPerson - discountPerPerson;
  const addonFeePerPerson = includeAddon ? Number(dur.addonFee) || 0 : 0;

  const officialTotal = officialFeePerPerson * count;
  const discountTotal = discountPerPerson * count;
  const serviceTotal = serviceFeePerPerson * count;
  const addonTotal = addonFeePerPerson * count;
  const total = officialTotal + serviceTotal + addonTotal;

  return {
    duration: dur,
    travelers: count,
    officialFeePerPerson,
    rawServiceFeePerPerson,
    discountPerPerson,
    serviceFeePerPerson,
    addonFeePerPerson,
    officialTotal,
    discountTotal,
    serviceTotal,
    addonTotal,
    total,
  };
}

export function buildChecklistSections(
  categoryId = "student",
  duration = 15,
  customDocs = {},
  optionalDocs = [],
  hiddenDocs = [],
  minInsuranceEur = 30000
) {
  const personalDocs = {
    id: "personal",
    number: 1,
    title: "Personal Documents",
    shortTitle: "Personal",
    items: [
      {
        id: "passport",
        title: "Valid Passport",
        detail:
          "At least 3 months validity beyond your planned return date from France and minimum 2 blank visa pages.",
        tip: "Issued within the last 10 years. Include copies of previous Schengen visas if applicable.",
      },
      {
        id: "photo",
        title: "Passport-size Photograph",
        detail:
          "Two recent 35×45 mm color photos meeting Schengen biometric specifications (plain light background).",
        tip: "Taken within the last 6 months; neutral expression, no glasses or shadows.",
      },
      {
        id: "application_form",
        title: "Schengen Visa Application Form",
        detail:
          "Completed and signed France-Visas Short-Stay Type C application form.",
        tip: "Use the Fill Online button to complete your details directly or download a pre-formatted PDF.",
        actions: ["fill", "download"],
      },
      {
        id: "cyprus_address",
        title: "Proof of Residential Address in Cyprus",
        detail:
          "Cyprus ARC / Yellow Slip / Pink Slip plus recent utility bill or registered rental agreement.",
        tip: "Your Cyprus residence permit should remain valid for at least 3 months after returning from France.",
      },
    ],
  };

  let categorySection;
  if (categoryId === "student") {
    categorySection = {
      id: "category",
      number: 2,
      title: "Student-Related Documents",
      shortTitle: "Student Docs",
      items: [
        {
          id: "admission_letter",
          title: "Admission Letter from College or Institute",
          detail:
            "Official acceptance or enrollment letter from your Cyprus college or university.",
          tip: "Must be on official institutional letterhead with stamp and signature.",
        },
        {
          id: "student_cert",
          title: "Current Student Certificate",
          detail:
            "Active enrollment confirmation issued for the current academic semester.",
          tip: "Issued within the last 30 days by your registrar or student affairs office.",
        },
        {
          id: "attendance_cert",
          title: "Attendance Certificate",
          detail:
            "Official attendance record confirming good standing and regular class participation.",
          tip: "Consulates check attendance to verify genuine student status in Cyprus.",
        },
        {
          id: "leave_approval",
          title: "College Leave Approval Letter (if available)",
          detail:
            "Written permission or academic holiday calendar confirming authorized travel dates.",
          tip: "If traveling during semester break, attach the official academic calendar.",
        },
        {
          id: "ongoing_studies",
          title: "Proof of Ongoing Studies",
          detail:
            "Valid student ID card, current semester fee receipt, or recent academic transcript.",
          tip: "Demonstrates strong ties and intent to return to Cyprus to complete your program.",
        },
      ],
    };
  } else if (categoryId === "employee") {
    categorySection = {
      id: "category",
      number: 2,
      title: "Employment Documents",
      shortTitle: "Employment",
      items: [
        {
          id: "emp_letter",
          title: "Employment Verification Letter",
          detail:
            "Official letter on company letterhead stating role, start date, and monthly gross salary.",
          tip: "Signed and stamped by HR or company director within the last 30 days.",
        },
        {
          id: "payslips",
          title: "Last 3 Months' Payslips",
          detail:
            "Itemized salary slips matching deposits shown on your Cyprus bank statements.",
          tip: "Ensure your name and employer details are clearly visible.",
        },
        {
          id: "leave_noc",
          title: "Approved Leave NOC Letter",
          detail:
            "No-Objection Certificate confirming approved annual leave dates for your France trip.",
          tip: "Must explicitly state your expected return-to-work date in Cyprus.",
        },
        {
          id: "social_insurance",
          title: "Cyprus Social Insurance Statement",
          detail:
            "Recent contribution history confirming active legal employment in Cyprus.",
          tip: "Downloadable from the Cyprus Social Insurance Services portal.",
        },
      ],
    };
  } else if (categoryId === "self_employed") {
    categorySection = {
      id: "category",
      number: 2,
      title: "Business & Self-Employed Documents",
      shortTitle: "Business Docs",
      items: [
        {
          id: "biz_reg",
          title: "Business Registration Certificate",
          detail:
            "Certificate of Incorporation / Registrar of Companies extract in Cyprus.",
          tip: "Include shareholder/director certificate if applicable.",
        },
        {
          id: "tax_returns",
          title: "Latest Tax Returns & Assessment",
          detail:
            "Most recent personal or corporate income tax return filed in Cyprus.",
          tip: "Include VAT registration certificate if your business is VAT-registered.",
        },
        {
          id: "biz_bank",
          title: "Company Bank Statements (3 Months)",
          detail:
            "Stamped corporate account statements showing active business transactions.",
          tip: "Separate from personal savings if you are drawing dividends or salary.",
        },
        {
          id: "trade_license",
          title: "Trade License or Professional Certificate",
          detail:
            "Active operating permit, municipal license, or freelance registration.",
          tip: "Shows ongoing commercial activity and ties to Cyprus.",
        },
      ],
    };
  } else {
    categorySection = {
      id: "category",
      number: 2,
      title: "Residency & Status Documents",
      shortTitle: "Status Docs",
      items: [
        {
          id: "residence_permit",
          title: "Valid Cyprus Residence Permit",
          detail:
            "ARC / Yellow Slip / Pink Slip valid for at least 3 months beyond your return date.",
          tip: "Bring both original card and front-and-back color copies.",
        },
        {
          id: "ties_cyprus",
          title: "Proof of Ties to Cyprus",
          detail:
            "Property deed, family registration, pension statement, or marriage certificate.",
          tip: "Helps establish clear intent to return to Cyprus after your trip.",
        },
        {
          id: "status_cover",
          title: "Signed Cover Letter Explaining Purpose & Status",
          detail:
            "Concise letter outlining your travel dates, accommodation, and financial backing.",
          tip: "Keep it factual and aligned with your flight and hotel reservations.",
        },
      ],
    };
  }

  const financialDocs = {
    id: "financial",
    number: 3,
    title: "Financial Documents",
    shortTitle: "Financial",
    items: [
      {
        id: "bank_statements",
        title: "Last 3 Months' Bank Statements",
        detail:
          "Official Cyprus bank statements showing regular transactions and sufficient funds.",
        tip: "Avoid sudden unexplained large cash deposits right before applying.",
      },
      {
        id: "bank_balance",
        title: "Bank Balance Certificate",
        detail:
          "Stamped letter from your bank confirming current available balance in EUR.",
        tip: "Recommended minimum ~€65/day with prepaid hotel, or ~€120/day without.",
      },
      {
        id: "sponsor_letter",
        title: "Sponsor Letter (if sponsored)",
        detail:
          "Signed affidavit of financial support from parent, guardian, or spouse.",
        tip: "Required for students or dependents whose trip is funded by a sponsor.",
      },
      {
        id: "sponsor_bank",
        title: "Sponsor's Bank Statements and Proof of Income",
        detail:
          "Sponsor's last 3 months' bank statements, employment/business proof, and passport copy.",
        tip: "Include birth certificate or family book to prove relationship with sponsor.",
      },
    ],
  };

  const travelDocs = {
    id: "travel",
    number: 4,
    title: "Travel Documents",
    shortTitle: "Travel",
    items: [
      {
        id: "hotel_booking",
        title: "Hotel Booking in France",
        detail:
          "Confirmed accommodation reservations covering every night of your stay in France.",
        tip: "Applicant name must appear on the booking confirmation.",
      },
      {
        id: "flight_reservation",
        title: "Round-Trip Flight Reservation",
        detail:
          "Confirmed return flight itinerary from Cyprus (LCA/PFO) to France and back.",
        tip: "Do not purchase non-refundable tickets until your visa is issued—use a verifiable reservation.",
      },
      {
        id: "travel_itinerary",
        title: `${duration} Days' Travel Itinerary`,
        detail: `Day-by-day sightseeing, city transfers, and stay plan tailored for your ${duration}-day France trip.`,
        tip: "Should match your hotel bookings and flight dates exactly.",
      },
      {
        id: "travel_insurance",
        title: `Schengen Travel Insurance with Minimum Coverage of ${formatEUR(minInsuranceEur)}`,
        detail:
          "Policy valid across all Schengen states covering medical emergencies, hospitalization, and repatriation.",
        tip: "Zero deductible policies are strongly preferred by the French Consulate.",
      },
    ],
  };

  const extraCategoryDocs = Array.isArray(customDocs?.[categoryId])
    ? customDocs[categoryId]
    : [];
  const globalExtraDocs = Array.isArray(customDocs?._all)
    ? customDocs._all
    : [];
  const optionalSet = new Set(Array.isArray(optionalDocs) ? optionalDocs : []);
  const hiddenSet = new Set(Array.isArray(hiddenDocs) ? hiddenDocs : []);

  const allExtra = [...extraCategoryDocs, ...globalExtraDocs];

  return [personalDocs, categorySection, financialDocs, travelDocs].map(
    (section) => {
      const sectionExtras = allExtra
        .filter((doc) => (doc.sectionId || "category") === section.id)
        .map((doc) => ({
          ...doc,
          tip:
            doc.tip ||
            "Added by Cyprus Visa Admin Desk as a supporting requirement.",
        }));
      return {
        ...section,
        items: [...section.items, ...sectionExtras]
          .filter((item) => !hiddenSet.has(item.id))
          .map((item) => ({
            ...item,
            optional: optionalSet.has(item.id),
          })),
      };
    }
  );
}

export const PROCESS_STEPS = [
  {
    title: "Select Stay Duration & Applicant Profile",
    days: "Step 1 · 5 mins",
    desc: "Choose your France tourist stay option (15, 30, 60, or 90 days) and applicant category to generate your exact fee breakdown and document checklist.",
    points: ["Instant EUR fee calculation", "Tailored Cyprus residency checklist"],
  },
  {
    title: "Complete Online Application & Document Audit",
    days: "Step 2 · Day 1–2",
    desc: "Fill out your applicant details, Cyprus residential address, and upload or verify your supporting documents for a thorough pre-submission check.",
    points: ["France-Visas form alignment", "Financial & sponsor verification"],
  },
  {
    title: "Travel Itinerary & €30,000 Insurance Packaging",
    days: "Step 3 · Day 3",
    desc: "Ensure your flight reservation, hotel bookings in France, day-by-day itinerary, and Schengen-compliant €30,000 medical insurance match seamlessly.",
    points: ["Confirmed reservation formatting", "Zero-gap date alignment"],
  },
  {
    title: "Biometrics Appointment in Cyprus",
    days: "Step 4 · Day 4–7",
    desc: "Submit your physical dossier and biometric fingerprints at the visa application center in Nicosia with your organized folder.",
    points: ["Appointment slot guidance", "Checklist-verified file order"],
  },
  {
    title: "Consulate Review & Passport Collection",
    days: "Step 5 · ~15 Working Days",
    desc: "Track your France Schengen Type C visa decision in real time and collect your passport stamped for travel to France.",
    points: ["~15 working days standard processing", "Live reference tracking"],
  },
];

export const FAQS = [
  {
    q: "Who can apply for a France Tourist Visa from Cyprus through this portal?",
    a: "Non-EU residents, international students, employees, and self-employed professionals legally residing in Cyprus (holding a valid ARC, Yellow Slip, Pink Slip, or Student Residence Permit) who need a Schengen Short-Stay Type C visa for tourism in France.",
  },
  {
    q: "What is the official Schengen visa fee and what stay durations are available?",
    a: "The standard official Schengen Short-Stay (Type C) visa fee is €90 per adult applicant. You can apply for 15, 30, 60, or 90 days depending on your itinerary and travel history, up to a maximum of 90 days within any 180-day period.",
  },
  {
    q: "How long does France Tourist Visa processing take?",
    a: "Standard processing takes approximately 15 working days from the date of your biometrics submission. We recommend applying 4 to 6 weeks before your intended departure date from Cyprus.",
  },
  {
    q: "What documents do students in Cyprus need to provide?",
    a: "In addition to your passport, Cyprus address proof, bank/sponsor statements, and travel bookings, students must include their College/University Admission Letter, Current Student Certificate, Attendance Certificate, College Leave Approval Letter (if available), and Proof of Ongoing Studies.",
  },
  {
    q: "Is €30,000 Schengen travel insurance mandatory?",
    a: "Yes. Every Schengen Type C tourist visa applicant must hold travel medical insurance with a minimum coverage of €30,000 covering emergency medical care, hospitalization, and repatriation across the entire Schengen Area for the full duration of the trip.",
  },
];
