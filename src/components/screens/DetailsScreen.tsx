import { ChevronLeft, Bookmark, Star, Check } from "lucide-react";
import { asset } from "@/lib/site";

/**
 * Recreation of the app's title page (lib/screens/details.dart): backdrop, watch status, your rating,
 * season chips and episode ticks. Laid out at 300 x 649, scaled by <Phone>.
 */
export function DetailsScreen() {
  const statuses = ["Watching", "Completed", "Plan to watch", "On hold", "Dropped"];
  const eps = [
    { n: 1, t: "Episode 1", done: true },
    { n: 2, t: "Episode 2", done: true },
    { n: 3, t: "Episode 3", done: false },
  ];
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#101114] font-sans text-[#f2f3f5]">
      {/* backdrop */}
      <div className="relative h-[250px] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/posters/rings.webp")} alt="" className="h-full w-full scale-125 object-cover object-[50%_28%] blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#101114]" />
        <div className="absolute left-3 top-4 grid h-8 w-8 place-items-center rounded-full bg-black/40"><ChevronLeft size={18} /></div>
        <div className="absolute right-3 top-4 grid h-8 w-8 place-items-center rounded-full bg-lime text-[#101114]"><Bookmark size={15} className="fill-current" /></div>
        <div className="absolute inset-x-4 bottom-1">
          <p className="text-[10px] text-[#9aa0ab]">Series · 2022 · 2 seasons</p>
          <h4 className="font-display text-[19px] font-bold leading-tight">The Lord of the Rings: The Rings of Power</h4>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-[#9aa0ab]"><Star size={11} className="fill-lime text-lime" /> 7.2</p>
        </div>
      </div>

      <div className="space-y-3 px-4 pt-2">
        <div>
          <p className="mb-1.5 font-display text-[12px] font-bold">Watch status</p>
          <div className="flex gap-1.5 overflow-hidden">
            {statuses.map((s, i) => (
              <span key={s} className={`shrink-0 rounded-full px-2.5 py-1.5 text-[9.5px] font-semibold ${i === 0 ? "bg-lime text-[#101114]" : "bg-[#202329] text-[#9aa0ab]"}`}>{s}</span>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1 font-display text-[12px] font-bold">Your rating</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={20} className={n <= 4 ? "fill-lime text-lime" : "text-white/20"} />)}
          </div>
        </div>
        <div>
          <p className="mb-1.5 font-display text-[12px] font-bold">Episodes</p>
          <div className="mb-2 flex gap-1.5">
            {["Season 1", "Season 2"].map((s, i) => (
              <span key={s} className={`rounded-full px-3 py-1 text-[10px] font-semibold ${i === 1 ? "bg-lime text-[#101114]" : "bg-[#202329] text-[#9aa0ab]"}`}>{s}</span>
            ))}
          </div>
          <div className="space-y-1.5">
            {eps.map((e) => (
              <div key={e.n} className="flex items-center justify-between rounded-xl bg-[#202329] px-3 py-2.5">
                <div>
                  <p className="text-[11px] font-semibold">{e.n}. {e.t}</p>
                  <p className="text-[9px] text-[#9aa0ab]">62 min</p>
                </div>
                <span className={`grid h-6 w-6 place-items-center rounded-full ${e.done ? "bg-lime text-[#101114]" : "border border-white/20"}`}>{e.done && <Check size={13} strokeWidth={3} />}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
