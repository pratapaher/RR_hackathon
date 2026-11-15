import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Wallet, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const PURSE = 32.5;
const RESERVE = 4.0; // squad-fill floor: 4 base-price slots

type Strat = "conservative" | "balanced" | "aggressive";
const TARGETS = [
  { name: "Arshdeep Singh", tag: "Indian LH death pacer", bracket: [11.0, 13.0, 16.5], color: "#EA1B84", plan: "Walk away above ₹16.5 Cr → pivot to Pathirana trade." },
  { name: "Shashank Singh", tag: "No. 6/7 crisis finisher", bracket: [7.0, 8.5, 11.0], color: "#EAA822", plan: "Bid early to price out PBKS RTM; fallback Ashutosh Sharma." },
  { name: "Mitchell Santner", tag: "Left-arm control spin", bracket: [3.5, 4.5, 6.5], color: "#34D399", plan: "Late-set value buy; fallback Adam Zampa re-acquisition." },
] as const;
const IDX: Record<Strat, number> = { conservative: 0, balanced: 1, aggressive: 2 };

export default function AuctionRoom() {
  const [strat, setStrat] = useState<Strat>("balanced");
  const bids = TARGETS.map((t) => t.bracket[IDX[strat]]);
  const spend = bids.reduce((a, b) => a + b, 0);
  const left = PURSE - spend;
  const over = left < RESERVE;

  const pick = (s: Strat) => {
    setStrat(s);
    window.dispatchEvent(new CustomEvent("auction-bid"));
    const total = TARGETS.reduce((a, t) => a + t.bracket[IDX[s]], 0);
    if (PURSE - total < RESERVE) toast.error(`₹${total.toFixed(1)} Cr breaks the ₹${RESERVE} Cr squad-fill reserve`, { description: "Drop to Balanced or walk away from one ceiling bid." });
    else toast.success(`${s[0].toUpperCase() + s.slice(1)} plan · ₹${(PURSE - total).toFixed(1)} Cr left in purse`);
  };

  return (
    <section className="mx-auto mt-14 sm:mt-24 max-w-[1440px] px-3 sm:px-4 md:px-8" data-testid="auction-room">
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="label mb-2 sm:mb-3 flex items-center gap-3 !text-gold"><span className="h-px w-8 bg-gold" /> 03 · War Room</div>
          <h2 className="display text-3xl sm:text-4xl md:text-5xl text-white">Auction Purse <span className="text-pink">& Strategy</span></h2>
        </div>
        <div className="metal flex w-full sm:w-auto justify-center rounded-md p-1" data-testid="strategy-toggle">
          {(Object.keys(IDX) as Strat[]).map((s) => (
            <button
              key={s}
              onClick={() => pick(s)}
              data-testid={`strategy-${s}`}
              className={cn(
                "flex-1 sm:flex-initial rounded px-3 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] cursor-pointer transition-all duration-200 text-center",
                strat === s ? "bg-pink text-white shadow-[0_0_15px_rgba(234,27,132,0.5)]" : "text-slate-400 hover:text-white hover:bg-white/5",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="glass rounded-xl p-4 sm:p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <Wallet className="h-6 w-6 sm:h-7 sm:w-7 text-gold shrink-0" />
            <div>
              <div className="label !text-[9px] sm:!text-[10px]">IPL 2027 Mini-Auction Purse (est.)</div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-white">₹{PURSE.toFixed(2)} Cr</div>
            </div>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-8 pt-3 sm:pt-0 border-t border-white/5 sm:border-0 text-left sm:text-right">
            <div>
              <div className="label !text-[9px] sm:!text-[10px]">Committed</div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-pink" data-testid="purse-committed">₹{spend.toFixed(1)} Cr</div>
            </div>
            <div>
              <div className="label !text-[9px] sm:!text-[10px]">Remaining</div>
              <div className={cn("font-mono text-xl sm:text-2xl font-bold", over ? "text-red-400" : "text-up")} data-testid="purse-remaining">₹{left.toFixed(1)} Cr</div>
            </div>
          </div>
        </div>

        {/* stacked purse bar */}
        <div className="relative mt-5 sm:mt-6 flex h-9 sm:h-10 overflow-hidden rounded-md bg-white/5" data-testid="purse-bar">
          {TARGETS.map((t, i) => (
            <motion.div
              key={t.name}
              className="flex h-full items-center overflow-hidden whitespace-nowrap px-2 sm:px-3 font-mono text-[10px] sm:text-[11px] font-bold text-navy"
              style={{ background: t.color }}
              animate={{ width: `${Math.min(100, (bids[i] / PURSE) * 100)}%` }}
              transition={{ type: "spring", stiffness: 110, damping: 20 }}
            >
              {t.name.split(" ")[0].toUpperCase()} ₹{bids[i]}
            </motion.div>
          ))}
          <div className="absolute inset-y-0 border-l-2 border-dashed border-white/60" style={{ left: `${((PURSE - RESERVE) / PURSE) * 100}%` }}>
            <span className="absolute -top-0.5 left-1 font-mono text-[8px] sm:text-[9px] text-white/70">RESERVE</span>
          </div>
        </div>
        {over && (
          <div className="mt-2.5 sm:mt-3 flex items-center gap-2 font-mono text-[10px] sm:text-[11px] text-red-300" data-testid="purse-warning">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> Ceiling-on-all breaches the ₹{RESERVE} Cr squad-fill reserve — RR walk away from one ceiling bid.
          </div>
        )}

        <div className="mt-6 sm:mt-8 grid gap-4 md:grid-cols-3">
          {TARGETS.map((t, i) => (
            <div
              key={t.name}
              className="rounded-lg border border-white/5 bg-navy-2/80 p-4 sm:p-5 transition-all duration-200 hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
              data-testid={`auction-target-${i}`}
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: t.color }} />
                <span className="label">Priority {i + 1}</span>
              </div>
              <div className="display mt-2 text-2xl text-white">{t.name}</div>
              <div className="text-[12px] text-slate-400">{t.tag}</div>
              <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded bg-white/5 text-center">
                {(["Floor", "Expected", "Ceiling"] as const).map((l, j) => (
                  <div key={l} className={cn("py-2.5", j === IDX[strat] ? "bg-pink/20" : "bg-navy-2")}>
                    <div className="font-mono text-[9px] tracking-[0.15em] text-slate-400">{l.toUpperCase()}</div>
                    <div className={cn("font-mono text-sm font-bold", j === IDX[strat] ? "text-white" : "text-slate-400")}>₹{t.bracket[j]}</div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[12px] leading-relaxed text-slate-300">{t.plan}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
