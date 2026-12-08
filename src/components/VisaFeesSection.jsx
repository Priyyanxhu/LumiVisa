import { ArrowRight, Check, CreditCard, ShieldPlus } from "lucide-react";
import SectionHeader from "./SectionHeader";
import {
  SCHENGEN_VISA_FEE_EUR,
  VISA_DURATIONS,
  computeFees,
  formatEUR,
} from "../data";

export default function VisaFeesSection({
  selectedDuration,
  onSelectDuration,
  onApply,
  category = "student",
  pricingRules = VISA_DURATIONS,
  studentDiscountEnabled = false,
  studentDiscountEur = 0,
  minInsuranceEur = 30000,
}) {
  const activePricing =
    Array.isArray(pricingRules) && pricingRules.length
      ? pricingRules
      : VISA_DURATIONS;
  const activeTierFee = computeFees({
    duration: selectedDuration,
    travelers: 1,
    includeAddon: false,
    category,
    pricingRules: activePricing,
    studentDiscountEnabled,
    studentDiscountEur,
  });

  return (
    <section id="fees" className="space-y-5">
      <SectionHeader
        eyebrow="Visa Fees & Stay Options"
        title="France Tourist Visa Stay Durations & Fees"
        subtitle={`Official Schengen Short-Stay (Type C) visa fee is ${formatEUR(activeTierFee.officialFeePerPerson)} per adult applicant. Choose your intended stay duration below to pre-fill your application.`}
      />

      {studentDiscountEnabled && category === "student" && studentDiscountEur > 0 && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-[12.5px] font-semibold text-emerald-800">
          Cyprus Student Service Discount active: {formatEUR(studentDiscountEur)} off Agency Service Fee for Student applicants.
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {activePricing.map((tier) => {
          const active = Number(selectedDuration) === tier.days;
          const computed = computeFees({
            duration: tier.days,
            travelers: 1,
            includeAddon: true,
            category,
            pricingRules: activePricing,
            studentDiscountEnabled,
            studentDiscountEur,
          });
          const basePlusService =
            computed.officialFeePerPerson + computed.serviceFeePerPerson;
          const totalWithAddon = computed.total;

          return (
            <div
              key={tier.days}
              className={`rounded-2xl border p-5 transition ${
                active
                  ? "border-[#EF1F3A] bg-white shadow-md ring-1 ring-[#EF1F3A]"
                  : "border-[#E3E8F2] bg-white shadow-sm hover:border-slate-300"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-full bg-[#EEF3FB] px-2.5 py-0.5 text-[10.5px] font-bold text-[#1745C8]">
                    {tier.entryType}
                  </span>
                  <h3 className="mt-2 font-display text-[20px] font-extrabold tabular-nums text-[#0F2454]">
                    {tier.label}
                  </h3>
                  <p className="text-[12px] text-[#5B667A]">{tier.subtitle}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5B667A]">
                    Base + Service
                  </p>
                  <p className="font-display text-[22px] font-extrabold tabular-nums text-[#0F2454]">
                    {formatEUR(basePlusService)}
                  </p>
                </div>
              </div>

              <dl className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-[12px]">
                <div className="flex justify-between text-[#5B667A]">
                  <dt>Official Schengen Fee</dt>
                  <dd className="font-bold tabular-nums text-[#0F2454]">
                    {formatEUR(computed.officialFeePerPerson)}
                  </dd>
                </div>
                <div className="flex justify-between text-[#5B667A]">
                  <dt>
                    Guided Verification &amp; Filing
                    {computed.discountPerPerson > 0 && (
                      <span className="ml-1.5 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-[#189C56]">
                        -{formatEUR(computed.discountPerPerson)} Student
                      </span>
                    )}
                  </dt>
                  <dd className="font-bold tabular-nums text-[#0F2454]">
                    {formatEUR(computed.serviceFeePerPerson)}
                  </dd>
                </div>
                <div className="flex justify-between text-[#5B667A]">
                  <dt>Optional Itinerary + {formatEUR(minInsuranceEur)} Cover</dt>
                  <dd className="font-bold tabular-nums text-[#189C56]">
                    +{formatEUR(computed.addonFeePerPerson)} (Total {formatEUR(totalWithAddon)})
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  onSelectDuration(tier.days);
                  onApply();
                }}
                className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-[12.5px] font-bold transition ${
                  active
                    ? "bg-[#EF1F3A] text-white hover:bg-[#D91630]"
                    : "border border-[#E3E8F2] bg-[#F8FAFC] text-[#0F2454] hover:border-[#EF1F3A] hover:bg-[#FFF3F5] hover:text-[#EF1F3A]"
                }`}
              >
                {active ? (
                  <>
                    <Check size={14} />
                    Selected · Proceed to Application
                  </>
                ) : (
                  <>
                    Select {tier.label} &amp; Apply
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Payment Options & Insurance Strip */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="flex items-start gap-3 rounded-2xl border border-[#E3E8F2] bg-white p-4 shadow-sm">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FB] text-[#1745C8]">
            <CreditCard size={17} />
          </span>
          <div>
            <p className="text-[13px] font-bold text-[#0F2454]">
              Supported EUR Payment Options
            </p>
            <p className="mt-0.5 text-[12px] text-[#5B667A]">
              Credit / Debit Card (Visa, Mastercard, Revolut), Apple Pay /
              Google Pay, and Cyprus SEPA Bank Transfer.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-2xl border border-[#E3E8F2] bg-white p-4 shadow-sm">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#189C56]">
            <ShieldPlus size={17} />
          </span>
          <div>
            <p className="text-[13px] font-bold text-[#0F2454]">
              Mandatory {formatEUR(minInsuranceEur)} Schengen Cover
            </p>
            <p className="mt-0.5 text-[12px] text-[#5B667A]">
              All 15–90 day France tourist visa applicants must carry medical
              repatriation insurance valid across the Schengen Area.
            </p>
          </div>
        </div>
      </div>

      {/* Important Notes Card (Matches Tripgation Visa Fees Page) */}
      <div className="rounded-2xl border border-[#DCE5F5] bg-[#EEF3FB] p-5">
        <h3 className="font-display text-[15px] font-extrabold text-[#0F2454]">
          Important Schengen Fee &amp; Refund Notes
        </h3>
        <ul className="mt-3 space-y-2 text-[12.5px] text-[#475569]">
          <li className="flex items-start gap-2">
            <Check size={14} className="mt-0.5 shrink-0 text-[#189C56]" />
            <span>
              The official Schengen Short-Stay (Type C) consulate fee of{" "}
              <strong className="text-[#0F2454]">
                {formatEUR(activeTierFee.officialFeePerPerson)}
              </strong>{" "}
              applies uniformly across 15, 30, 60, and 90-day tourist requests.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Check size={14} className="mt-0.5 shrink-0 text-[#189C56]" />
            <span>
              VFS Nicosia biometric logistics and courier fees are clearly
              itemized before final submission with zero hidden charges.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Check size={14} className="mt-0.5 shrink-0 text-[#189C56]" />
            <span>
              Official embassy fees are non-refundable by the French Consulate
              once biometrics are submitted; service packages include pre-audit
              re-verification at no extra charge.
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
