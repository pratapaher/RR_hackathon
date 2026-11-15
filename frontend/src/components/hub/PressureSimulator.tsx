import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Gauge, Crown } from "lucide-react";
import { PLAYERS, type Player } from "@/data/players";
import { cn } from "@/lib/utils";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const sig = (x: number) => 1 / (1 + Math.exp(-x));

/** Chasing side assumed at 92% of pro-rata target when `balls` remain. */
function scenario(target: number, balls: number, _wkts: number) {
  const score = Math.round(target * ((120 - balls) / 120) * 0.92);
  const need = target - score;
  const rrr = (need / balls) * 6;
  return { score, need, rrr };
}

function batWin(p: Player, rrr: number, wkts: number) {
  const cap = (p.hp / 100) * 6; // runs per over at pressure SR
  let k = 0.86 + (p.pdi - 70) / 220;
  if (wkts >= 5) k += (p.radar[1] - 80) / 420;
  if (rrr > 10) k += (p.radar[2] - 80) / 420;
  k -= (wkts - 2) * 0.014;
  return clamp(Math.round(sig((cap * k - rrr) / 3.2) * 100), 3, 97);
}

function bowlWin(p: Player, rrr: number, wkts: number) {
  let leak = p.hp * 1.35 * (1.18 - (p.pdi - 70) / 220); // death-phase inflation
  leak -= (p.radar[0] - 80) / 40; // death-overs skill
  leak -= (wkts - 2) * 0.22; // tail exposed
  return clamp(Math.round(sig((rrr - leak) / 3.2) * 100), 3, 97);
}

function Slider({ label, value, min, max, onChange, testid, unit = "" }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void; testid: string; unit?: string }) {
  const fill = `${((value - min) / (max - min)) * 100}%`;
  return (
    <label className="block">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="label">{label}</span>
        <span className="font-mono text-lg font-bold text-white" data-testid={`${testid}-value`}>{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className="rr-range"
        style={{ "--fill": fill } as CSSProperties}
        data-testid={testid}
      />
      <div className="mt-1 flex justify-between font-mono text-[9px] text-slate-500"><span>{min}</span><span>{max}</span></div>
    </label>
  );
}

function Board({ title, rows, testid }: { title: string; rows: { p: Player; w: number }[]; testid: string }) {
  return (
    <div className="rounded-lg border border-white/5 bg-navy-2/80 p-4 transition-all duration-200 hover:border-white/15" data-testid={testid}>
      <div className="label mb-3">{title}</div>
      <div className="space-y-2">
        {rows.map(({ p, w }, i) => (
          <div
            key={p.name}
            className="grid grid-cols-[1fr_auto] items-center gap-3 rounded p-1.5 transition-colors duration-150 hover:bg-white/[0.04]"
          >
            <div>
              <div className="flex items-center gap-2 text-[13px]">
                {i === 0 ? (
                  <Crown className="h-3.5 w-3.5 text-gold shrink-0" />
                ) : (
                  <span className="font-mono text-[10px] text-slate-500 w-3.5 text-center">#{i + 1}</span>
                )}
                <span className={cn("font-semibold", i === 0 ? "text-white" : "text-slate-300")}>{p.name}</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  className={cn("h-full rounded-full", i === 0 ? "bg-gradient-to-r from-pink to-gold shadow-[0_0_8px_rgba(234,27,132,0.6)]" : "bg-pink/60")}
                  animate={{ width: `${w}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                />
              </div>
            </div>
            <span className={cn("w-12 text-right font-mono text-sm font-bold", i === 0 ? "text-gold" : "text-slate-400")}>{w}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PressureSimulator() {
  const [target, setTarget] = useState(196);
  const [balls, setBalls] = useState(24);
  const [wkts, setWkts] = useState(5);
  const s = scenario(target, balls, wkts);

  const { bats, bowls } = useMemo(() => {
    const bats = PLAYERS.bat.map((p) => ({ p, w: batWin(p, s.rrr, wkts) })).sort((a, b) => b.w - a.w).slice(0, 4);
    const bowls = PLAYERS.bowl.map((p) => ({ p, w: bowlWin(p, s.rrr, wkts) })).sort((a, b) => b.w - a.w).slice(0, 4);
    return { bats, bowls };
  }, [s.rrr, wkts]);

  const level = s.rrr >= 14 ? ["EXTREME CRISIS", "text-pink border-pink/50 bg-pink/10"] : s.rrr >= 10.5 ? ["HIGH PRESSURE", "text-gold border-gold/50 bg-gold/10"] : ["CONTROLLED", "text-up border-up/50 bg-up/10"];

  return (
    <section className="mx-auto mt-14 sm:mt-24 max-w-[1440px] px-3 sm:px-4 md:px-8" data-testid="pressure-simulator">
      <div className="mb-6 sm:mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="label mb-2 sm:mb-3 flex items-center gap-3 !text-gold"><span className="h-px w-8 bg-gold" /> 02 · Scenario Engine</div>
          <h2 className="display text-3xl sm:text-4xl md:text-5xl text-white">Pressure <span className="text-pink">Simulator</span></h2>
        </div>
        <p className="max-w-md text-xs sm:text-sm text-slate-400">Set the chase. The model re-ranks all 20 shortlisted players by historical win-conversion in that exact state.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
        <div className="glass space-y-6 sm:space-y-7 rounded-xl p-4 sm:p-6">
          <Slider label="Target Score" value={target} min={140} max={240} onChange={setTarget} testid="slider-target" />
          <Slider label="Balls Remaining" value={balls} min={6} max={36} onChange={setBalls} testid="slider-balls" />
          <Slider label="Wickets Down" value={wkts} min={2} max={8} onChange={setWkts} testid="slider-wickets" />
          <div className="border-t border-white/5 pt-4 sm:pt-5 font-mono text-[10px] sm:text-[11px] leading-relaxed text-slate-400">
            Chasing side at <span className="text-white" data-testid="sim-score">{s.score}/{wkts}</span> after {((120 - balls) / 6).toFixed(1)} ov ·
            needs <span className="text-white">{s.need}</span> off <span className="text-white">{balls}</span>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="glass flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 rounded-xl p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-5">
              <Gauge className="h-7 w-7 sm:h-8 sm:w-8 text-pink shrink-0" />
              <div>
                <div className="label !text-[9px] sm:!text-[10px]">Required Run Rate</div>
                <motion.div key={s.rrr.toFixed(2)} initial={{ opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }} className="font-mono text-3xl sm:text-5xl font-bold tracking-tight text-white" data-testid="sim-rrr">
                  {s.rrr.toFixed(2)}
                </motion.div>
              </div>
              <span className={cn("rounded-sm border px-2.5 py-1 sm:px-3 sm:py-1.5 font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.15em] transition-all duration-300", level[1], s.rrr >= 14 && "animate-pulse shadow-[0_0_15px_rgba(234,27,132,0.4)]")} data-testid="sim-pressure-level">{level[0]}</span>
            </div>
            <div className="border-t border-white/5 pt-3 sm:border-0 sm:pt-0 sm:text-right">
              <div className="label !text-[9px] sm:!text-[10px]">Deploy First</div>
              <div className="display mt-0.5 sm:mt-1 text-xl sm:text-2xl text-gold" data-testid="sim-best-batter">{bats[0].p.name}</div>
              <div className="font-mono text-[10px] sm:text-[11px] text-slate-400">{bats[0].w}% chase-win probability</div>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Board title="Best to Chase It · Batters" rows={bats} testid="sim-board-batters" />
            <Board title="Best to Defend It · Bowlers" rows={bowls} testid="sim-board-bowlers" />
          </div>
        </div>
      </div>
    </section>
  );
}
