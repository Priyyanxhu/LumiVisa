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
      className="sticky top-[76px] z-40 border-b border-[#E2E7F4] bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-5">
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
                className={`relative shrink-0 whitespace-nowrap px-3.5 py-4 text-[13.5px] font-semibold transition ${
                  isActive
                    ? "text-[#FF2045]"
                    : "text-[#5C6488] hover:text-[#14206B]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-2 bottom-0 h-[3px] rounded-full bg-[#FF2045]" />
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenTrack}
          className="hidden shrink-0 items-center gap-1.5 rounded-[10px] border border-[#E2E7F4] bg-white px-4 py-2 text-[12.5px] font-bold text-[#14206B] shadow-sm transition hover:border-slate-300 hover:bg-[#F6F9FF] sm:inline-flex"
        >
          <Search size={13.5} className="text-[#5C6488]" />
          Track Application
        </button>
      </div>
    </div>
  );
}
