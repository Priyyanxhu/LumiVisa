import { ArrowRight, Calculator, ChevronUp, X } from "lucide-react";
import Modal from "./Modal";
import FeeWidget from "./FeeWidget";
import { formatEUR } from "../data";
import Flag from "./Flag";

export default function MobileFeeBar({
  total,
  duration,
  travelers,
  onApply,
  widgetProps,
  open,
  onOpenChange,
}) {
  return (
    <>
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden"
        style={{ paddingBottom: "max(0.65rem, env(safe-area-inset-bottom))" }}
      >
        <div className="flex items-center gap-3 px-4 pt-2.5">
          <button
            type="button"
            onClick={() => onOpenChange(true)}
            className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl text-left"
            aria-label="Open France visa fee calculator"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Calculator size={16} />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1 truncate text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                <Flag code="france" className="h-2.5 w-3.5" />
                {duration} Days · {travelers}{" "}
                {travelers === 1 ? "Applicant" : "Applicants"}
              </span>
              <span className="flex items-center gap-1">
                <span className="font-display text-[17px] font-extrabold leading-tight tabular-nums text-slate-900">
                  {formatEUR(total)}
                </span>
                <ChevronUp size={13} className="text-slate-400" />
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={onApply}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-3 text-[12.5px] font-semibold text-white shadow-md shadow-blue-600/25 transition active:scale-[0.98]"
          >
            Apply Now
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <Modal open={open} onClose={() => onOpenChange(false)} hideClose size="md">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 bg-white/95 px-5 py-3 backdrop-blur">
          <p className="font-display text-[14px] font-bold text-slate-900">
            France Visa Fee Calculator
          </p>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500"
            aria-label="Close fee calculator"
          >
            <X size={15} />
          </button>
        </div>
        <FeeWidget
          {...widgetProps}
          embedded
          onProceed={() => {
            onOpenChange(false);
            onApply();
          }}
        />
      </Modal>
    </>
  );
}
