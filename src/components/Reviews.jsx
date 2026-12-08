import { BadgeCheck, Clock3, ShieldCheck, Star } from "lucide-react";
import SectionHeader from "./SectionHeader";

export default function Reviews({ country }) {
  return (
    <section id="reviews" className="border-b border-slate-100 py-8 lg:py-10">
      <SectionHeader
        eyebrow="Student Reviews"
        title="Recent admits & visa approvals"
        subtitle={`Real students who moved to ${country.name} with a counselor in their corner.`}
        right={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10.5px] font-semibold text-slate-600 shadow-sm">
            <Star size={11.5} className="fill-amber-400 text-amber-400" />
            4.9/5 · 2,400+ reviews
          </span>
        }
      />

      <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {country.reviews.map((review) => (
          <article
            key={review.name}
            className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-card"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-0.5">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star
                    key={index}
                    size={11.5}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wide text-emerald-700">
                <BadgeCheck size={10} />
                Verified
              </span>
            </div>

            <p className="mt-2.5 flex-1 text-[11.5px] leading-relaxed text-slate-600">
              “{review.quote}”
            </p>

            <div className="mt-3">
              <p className="truncate font-display text-[12px] font-bold text-slate-900">
                {review.university}
              </p>
              <p className="mt-0.5 text-[10.5px] text-slate-500">
                {review.course} · {review.intake}
              </p>
            </div>

            <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-500 text-[9px] font-bold text-white">
                {review.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[10.5px] font-semibold text-slate-800">
                  {review.name}
                </p>
                <p className="text-[9px] text-slate-400">
                  Student visa holder
                </p>
              </div>
              <span className="flex shrink-0 items-center gap-1 text-[9px] font-semibold text-emerald-600">
                <Clock3 size={10} />
                {review.approvedIn}
              </span>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-400">
        <ShieldCheck size={12} className="text-emerald-500" />
        Every review is from a verified student visa holder. Names shown with
        permission.
      </p>
    </section>
  );
}
