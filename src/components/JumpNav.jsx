import { Search } from "lucide-react";

export const JUMP_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "documents", label: "Document Checklist" },
  { id: "process", label: "Application Process" },
  { id: "fees", label: "Visa Fees" },
  { id: "application", label: "Application Form" },
  { id: "faqs", label: "FAQ" },
];

export default function JumpNav({ activePage, onSelectPage, onOpenTrack }) {
  return (
    <div
      id="subnav-tabs"
      className="border-b border-[#E3E8F2] bg-white"
    >
      <div className="flex w-full items-center justify-between gap-4 px-4 sm:px-6">
        <nav
          aria-label="Page sections"
          className="no-scrollbar -ml-3 flex gap-1 overflow-x-auto"
        >
          {JUMP_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage(item.id)}
                className={`relative shrink-0 whitespace-nowrap px-3.5 py-3.5 text-[13px] font-semibold transition ${
                  isActive
                    ? "text-[#EF1F3A]"
                    : "text-[#475569] hover:text-[#0F2454]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-[#EF1F3A]" />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenTrack}
          className="hidden shrink-0 items-center gap-1.5 rounded-xl border border-[#E3E8F2] bg-white px-4 py-1.5 text-[12.5px] font-bold text-[#0F2454] shadow-sm transition hover:border-slate-300 hover:bg-slate-50 sm:inline-flex"
        >
          <Search size={13.5} className="text-[#475569]" />
          Track Application
        </button>
      </div>
    </div>
  );
}
