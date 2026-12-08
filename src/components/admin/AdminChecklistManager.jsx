import { useState } from "react";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { APPLICANT_CATEGORIES, buildChecklistSections } from "../../data";

const SECTION_TARGETS = [
  { id: "personal", label: "1. Personal Documents" },
  { id: "category", label: "2. Category-Specific Docs" },
  { id: "financial", label: "3. Financial Documents" },
  { id: "travel", label: "4. Travel Documents" },
];

export default function AdminChecklistManager({
  customDocs,
  onAddCustomDoc,
  onRemoveCustomDoc,
  optionalDocs,
  onToggleOptional,
  hiddenDocs = [],
  onToggleHiddenDoc,
  minInsuranceEur = 30000,
}) {
  const [selectedCategory, setSelectedCategory] = useState("student");
  const [targetSection, setTargetSection] = useState("category");
  const [newTitle, setNewTitle] = useState("");
  const [newDetail, setNewDetail] = useState("");
  const [newTip, setNewTip] = useState("");

  // Pass empty hiddenDocs here so Admin still sees hidden built-in items to restore them
  const sections = buildChecklistSections(
    selectedCategory,
    15,
    customDocs,
    optionalDocs,
    [],
    minInsuranceEur
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const ownerKey = targetSection === "category" ? selectedCategory : "_all";
    onAddCustomDoc(ownerKey, {
      id: `custom_${Date.now()}`,
      sectionId: targetSection,
      title: newTitle.trim(),
      detail:
        newDetail.trim() || "Required supporting document for Cyprus applicants.",
      tip:
        newTip.trim() ||
        "Added by Cyprus Visa Admin Desk as a supporting requirement.",
    });
    setNewTitle("");
    setNewDetail("");
    setNewTip("");
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-[16px] font-extrabold text-slate-900">
              Dynamic Checklist Manager (All 4 Sections)
            </h3>
            <p className="mt-0.5 text-[12.5px] text-slate-500">
              Toggle Mandatory/Optional, hide/show built-in items, or add custom
              requirements across Personal, Category, Financial &amp; Travel
              sections.
            </p>
          </div>
          <div className="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
            {APPLICANT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-[11.5px] font-semibold transition ${
                  selectedCategory === cat.id
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {sections.map((section) => (
            <div
              key={section.id}
              className="overflow-hidden rounded-xl border border-slate-200"
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5">
                <h4 className="font-display text-[13px] font-bold text-slate-900">
                  {section.number}. {section.title}
                </h4>
                <span className="text-[11px] font-semibold text-slate-500">
                  {section.items.filter((d) => !hiddenDocs.includes(d.id)).length}{" "}
                  active / {section.items.length} total
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {section.items.map((doc) => {
                  const isOptional = optionalDocs.includes(doc.id);
                  const isHidden = hiddenDocs.includes(doc.id);
                  const isCustom = doc.id.startsWith("custom_");
                  const ownerKey =
                    (doc.sectionId || section.id) === "category"
                      ? selectedCategory
                      : "_all";
                  return (
                    <div
                      key={doc.id}
                      className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 ${
                        isHidden ? "bg-slate-50/80 opacity-60" : ""
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] font-semibold text-slate-900">
                          {doc.title}
                        </p>
                        <p className="text-[11.5px] text-slate-500">
                          {doc.detail}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleOptional(doc.id)}
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                            isOptional
                              ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                              : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                          }`}
                        >
                          {isOptional ? "Optional" : "Mandatory"}
                        </button>
                        {!isCustom && onToggleHiddenDoc && (
                          <button
                            type="button"
                            onClick={() => onToggleHiddenDoc(doc.id)}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                              isHidden
                                ? "bg-slate-200 text-slate-700"
                                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            {isHidden ? (
                              <>
                                <Eye size={12} />
                                Hidden (Restore)
                              </>
                            ) : (
                              <>
                                <EyeOff size={12} />
                                Visible
                              </>
                            )}
                          </button>
                        )}
                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => onRemoveCustomDoc(ownerKey, doc.id)}
                            aria-label="Remove custom document"
                            className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAdd}
          className="mt-5 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-[190px_1fr_1.2fr_1fr_auto]"
        >
          <select
            value={targetSection}
            onChange={(e) => setTargetSection(e.target.value)}
            aria-label="Target checklist section"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] font-semibold text-slate-700 focus:border-blue-500 focus:outline-none"
          >
            {SECTION_TARGETS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="New document title..."
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] focus:border-blue-500 focus:outline-none"
          />
          <input
            type="text"
            value={newDetail}
            onChange={(e) => setNewDetail(e.target.value)}
            placeholder="Requirement description..."
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] focus:border-blue-500 focus:outline-none"
          />
          <input
            type="text"
            value={newTip}
            onChange={(e) => setNewTip(e.target.value)}
            placeholder="Helpful tip (optional)..."
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] focus:border-blue-500 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={14} />
            Add Requirement
          </button>
        </form>
      </div>
    </div>
  );
}
