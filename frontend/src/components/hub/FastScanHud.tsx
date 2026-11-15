import { motion } from "motion/react";
import { TrendingUp, ShieldCheck, Target } from "lucide-react";
import { FILTERS, PLAYERS, type FilterKey, type Mode, spotlight } from "@/data/players";
import { cn } from "@/lib/utils";

const avg = (n: number[]) => n.reduce((a, b) => a + b, 0) / n.length;

export default function FastScanHud({
  mode,
  filter,
  onFilter,
}: {
  mode: Mode;
  filter: FilterKey | null;
  onFilter: (f: FilterKey | null) => void;
}) {
  const batDelta = avg(PLAYERS.bat.map((p) => p.hp - p.base));
  const bowlDrift = avg(PLAYERS.bowl.map((p) => p.hp - p.base));
  const pdi = avg([...PLAYERS.bat, ...PLAYERS.bowl].map((p) => p.pdi));
  const lit = spotlight(mode, filter).map((r) => PLAYERS[mode][r - 1].short);

  const kpis = [
    { icon: TrendingUp, k: `+${batDelta.toFixed(1)}`, u: "ΔSR", d: "Avg pressure lift · Top 10 batters", c: "text-up", t: "kpi-bat-delta" },
    { icon: ShieldCheck, k: `+${bowlDrift.toFixed(2)}`, u: "ΔECON", d: "Avg drift · Top 10 bowlers (IPL avg +0.85)", c: "text-gold", t: "kpi-bowl-drift" },
    { icon: Target, k: `${pdi.toFixed(0)}%`, u: "PDI", d: "Pressure Delivery Index · shortlist mean", c: "text-pink", t: "kpi-pdi" },
  ];

  return (
    <section className="mx-auto max-w-[1440px] px-3 sm:px-4 md:px-8 pt-6 sm:pt-10 md:pt-14" data-testid="fast-scan-hud">
      <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
          <div className="label mb-2.5 sm:mb-4 flex items-center gap-3 !text-gold">
            <span className="h-px w-8 bg-gold" /> 30-Second Franchise Brief
          </div>
          <h1 className="display text-3xl sm:text-5xl md:text-6xl xl:text-7xl text-white" data-testid="hud-headline">
            Why positive <span className="text-pink">Δ-Lift</span>
            <br />
            wins <span className="text-gold">trophies.</span>
          </h1>
          <p className="mt-3.5 sm:mt-5 max-w-xl text-xs sm:text-sm md:text-[15px] leading-relaxed text-slate-300">
            Averages lie in T20. We rank players only by how much <em className="not-italic text-white">better</em> they get
            when the match is on the line — strike-rate lift for batters, economy hold for bowlers — then map every pick to
            a real gap in the Royals XI at Sawai Mansingh Stadium.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-pink/20 bg-pink/15 shadow-[0_12px_36px_rgba(0,0,0,0.5)]">
          {kpis.map(({ icon: Icon, k, u, d, c, t }, i) => (
            <motion.div
              key={u}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
              className="bg-navy-2/95 p-2.5 sm:p-4 md:p-5 transition-colors duration-200 hover:bg-navy-2 min-w-0"
              data-testid={t}
            >
              <div className="flex items-center justify-between">
                <Icon className={cn("mb-1.5 sm:mb-3 h-3.5 w-3.5 sm:h-4 sm:w-4", c)} />
                <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              </div>
              <div className={cn("font-mono text-lg sm:text-2xl md:text-3xl font-bold tracking-tight truncate", c)}>{k}</div>
              <div className="mt-0.5 font-mono text-[8px] sm:text-[10px] tracking-[0.2em] text-white">{u}</div>
              <div className="mt-1 sm:mt-2 text-[9px] sm:text-[11px] leading-tight sm:leading-snug text-slate-400 line-clamp-2 sm:line-clamp-none">{d}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2 sm:gap-2.5" data-testid="filter-pills">
        <span className="label mr-1 sm:mr-2">Judge Spotlight</span>
        {FILTERS.map((f) => {
          const on = filter === f.key;
          return (
            <motion.button
              key={f.key}
              onClick={() => onFilter(on ? null : f.key)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              data-testid={`filter-pill-${f.key}`}
              aria-pressed={on}
              className={cn(
                "group flex items-center gap-1.5 sm:gap-2 rounded-full border px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-[13px] cursor-pointer transition-[background-color,border-color,color,box-shadow] duration-200",
                on
                  ? "border-pink bg-pink text-white shadow-[0_0_28px_rgba(234,27,132,0.55)]"
                  : "border-white/12 bg-white/[0.03] text-slate-200 hover:border-pink/60 hover:text-white hover:bg-white/[0.06]",
              )}
            >
              <span className="transition-transform duration-200 group-hover:scale-110">{f.emoji}</span>
              <span className="font-semibold">{f.label}</span>
              <span className={cn("font-mono text-[10px] sm:text-[11px]", on ? "text-white/80" : "text-slate-500")}>{f.detail}</span>
            </motion.button>
          );
        })}
        {lit.length > 0 && (
          <motion.span
            key={filter + mode}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full sm:w-auto font-mono text-[10px] sm:text-[11px] tracking-[0.1em] text-gold mt-1 sm:mt-0"
            data-testid="spotlight-result"
          >
            ▸ SPOTLIGHT: {lit.join(" · ")}
          </motion.span>
        )}
      </div>
    </section>
  );
}
