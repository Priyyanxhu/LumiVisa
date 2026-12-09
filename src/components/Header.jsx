import { useState } from "react";
import {
  Headphones,
  Menu,
  Search,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "documents", label: "Document Checklist" },
  { id: "process", label: "Application Process" },
  { id: "fees", label: "Visa Fees" },
  { id: "application", label: "Apply Online" },
  { id: "faqs", label: "FAQ" },
];

export default function Header({
  activePage,
  onSelectPage,
  onOpenTrack,
  onOpenApply,
  onOpenSupport,
  onOpenAdmin,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (id) => {
    setMobileOpen(false);
    onSelectPage(id);
  };

  return (
    <>
      {/* Top Utility Bar (scrolls naturally, matches #0B0B45 chrome) */}
      <div className="w-full bg-[#0B0B45] text-[12px] text-white/85">
        <div className="mx-auto flex h-10 w-full max-w-[1200px] items-center justify-between gap-4 px-6">
          <p className="flex items-center gap-1.5 truncate font-medium">
            <Zap size={13} className="shrink-0 text-[#F5A623]" />
            <span className="truncate">
              Technology-Driven France Tourist Visa Portal · Cyprus
            </span>
          </p>

          <div className="hidden items-center gap-5 sm:flex">
            <span className="whitespace-nowrap text-white/75">
              EUR · Schengen Type C · 15–90 Days
            </span>
            <button
              type="button"
              onClick={onOpenSupport}
              className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-white/90 transition hover:text-[#F5A623]"
            >
              <Headphones size={13} />
              24×7 Support
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header (matches #0D0E26 dark header + 1200px container) */}
      <header className="sticky top-0 z-50 w-full border-b border-[#26284F] bg-[#0D0E26] shadow-md">
        <div className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-between gap-4 px-6">
          <button
            type="button"
            onClick={() => handleLink("overview")}
            className="flex shrink-0 flex-col rounded-xl bg-white px-4 py-1.5 text-left shadow-sm"
            aria-label="Tripgation France Tourist Visa Portal"
          >
            <span className="flex items-baseline font-display text-[20px] font-extrabold leading-none tracking-tight">
              <span className="text-[#14206B]">Trip</span>
              <span className="text-[#FF2045]">gation</span>
              <span className="ml-0.5 text-[9px] font-bold text-[#14206B]">
                ®
              </span>
            </span>
            <span className="mt-0.5 text-[8.5px] italic font-medium text-slate-500">
              Experience the excitement....!!
            </span>
          </button>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.id)}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-medium transition ${
                    active
                      ? "bg-white/12 text-white"
                      : "text-[#EEF0FF]/85 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={onOpenTrack}
              aria-label="Track France Visa Application"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#EEF0FF]/85 transition hover:bg-white/10 hover:text-white"
            >
              <Search size={17} />
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[11px] border border-white/25 bg-white/10 px-3.5 py-2 text-[12.5px] font-bold text-white transition hover:border-[#F5A623]/70 hover:bg-white/15"
            >
              <ShieldCheck size={14} className="text-[#F5A623]" />
              Admin Panel
            </button>
            <button
              type="button"
              onClick={onOpenApply}
              className="whitespace-nowrap rounded-[11px] bg-[#FF2045] px-5 py-2.5 text-[13.5px] font-bold text-white shadow-sm transition hover:bg-[#D10F34] active:scale-[0.98]"
            >
              Apply Now
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#26284F] bg-[#0B0B45] px-4 pb-5 pt-3 lg:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.id)}
                  className={`rounded-xl px-3 py-2.5 text-left text-[14px] font-medium ${
                    activePage === item.id
                      ? "bg-white/15 text-white"
                      : "text-white/85 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSupport?.();
                }}
                className="rounded-xl border border-white/20 bg-white/10 px-2.5 py-2.5 text-[12px] font-semibold text-white"
              >
                24×7 Support
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTrack();
                }}
                className="rounded-xl border border-white/20 bg-white/10 px-2.5 py-2.5 text-[12px] font-semibold text-white"
              >
                Track
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmin?.();
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#F5A623]/40 bg-white/10 px-2.5 py-2.5 text-[12px] font-bold text-white"
              >
                <ShieldCheck size={13} className="text-[#F5A623]" />
                Admin Panel
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenApply();
                }}
                className="rounded-xl bg-[#FF2045] px-3 py-2.5 text-[12.5px] font-bold text-white"
              >
                Apply Now
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
