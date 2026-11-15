import { AnimatePresence, motion } from "motion/react";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Legend } from "recharts";
import { Flame, MapPin, Quote, Zap } from "lucide-react";
import { IPL_AVG, RADAR_AXES, delta, deltaPct, type Player } from "@/data/players";
import PlayerCutout from "./PlayerCutout";
import { cn } from "@/lib/utils";

const ROUTE_STYLE: Record<Player["routeTier"], string> = {
  benchmark: "bg-gold text-navy",
  auction: "bg-pink text-white",
  trade: "bg-white text-navy",
};

function PdiGauge({ value }: { value: number }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-[92px] w-[92px]" data-testid="pdi-gauge">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
        <motion.circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="url(#pdi-grad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - value / 100) }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
        <defs>
          <linearGradient id="pdi-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EA1B84" />
            <stop offset="100%" stopColor="#EAA822" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="font-mono text-xl font-bold text-white" data-testid="pdi-value">{value}%</div>
          <div className="font-mono text-[8px] tracking-[0.2em] text-slate-400">PDI</div>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, sub, tone = "white", testid }: { label: string; value: string; sub: string; tone?: "white" | "up" | "gold" | "pink"; testid: string }) {
  const color = { white: "text-white", up: "text-up", gold: "text-gold", pink: "text-pink" }[tone];
  return (
    <div className="bg-navy-2/90 p-3 sm:p-4 transition-all duration-200 hover:bg-navy-2 hover:shadow-md" data-testid={testid}>
      <div className="label !text-[9px] sm:!text-[10px]">{label}</div>
      <div className={cn("mt-1.5 sm:mt-2 font-mono text-xl sm:text-[26px] font-bold leading-none tracking-tight transition-transform duration-200 group-hover:scale-105", color)}>{value}</div>
      <div className="mt-1 sm:mt-1.5 text-[10px] sm:text-[11px] text-slate-400">{sub}</div>
    </div>
  );
}

export default function PlayerStage({ p }: { p: Player }) {
  const bat = p.mode === "bat";
  const d = delta(p);
  const dp = deltaPct(p);
  const axes = RADAR_AXES[p.mode];
  const radar = axes.map((a, i) => ({ axis: a, player: p.radar[i], avg: IPL_AVG[p.mode][i] }));
  const key = `${p.mode}-${p.rank}`;

  return (
    <section id="player-stage" className="mx-auto mt-6 max-w-[1440px] px-3 sm:px-4 md:px-8 scroll-mt-24" data-testid="player-stage">
      <div className="grid overflow-hidden rounded-xl border border-pink/20 lg:grid-cols-[45fr_55fr]">
        {/* LEFT — cinematic showcase */}
        <div className="relative flex min-h-[440px] sm:min-h-[520px] items-end justify-center overflow-hidden bg-[#12090a]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,rgba(234,27,132,0.45),transparent_55%),radial-gradient(circle_at_70%_25%,rgba(234,168,34,0.28),transparent_45%)]" />
          <div className="anim-scan absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.025)_0_1px,transparent_1px_4px)]" />
          <AnimatePresence mode="wait">
            <motion.div key={key} className="absolute inset-0" exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              {/* RR Royal Profile Watermark Badge */}
              <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-20 flex items-center gap-2 sm:gap-2.5 rounded-full border border-white/15 bg-navy/85 px-2.5 py-1 sm:px-3 sm:py-1.5 backdrop-blur-md shadow-xl">
                <img
                  src="/rr-logo.png"
                  alt="Rajasthan Royals"
                  className="h-6 sm:h-7 w-auto max-w-[28px] sm:max-w-[32px] object-contain drop-shadow-[0_0_10px_rgba(234,27,132,0.6)]"
                />
                <div className="leading-tight">
                  <div className="font-heading text-[10px] sm:text-[11px] font-black tracking-wider text-white">RAJASTHAN ROYALS</div>
                  <div className="font-mono text-[7px] sm:text-[8px] tracking-[0.16em] text-gold">ROYAL PROFILE</div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="display pointer-events-none absolute -left-4 top-2 select-none text-[180px] sm:text-[220px] md:text-[300px] text-white/[0.06]"
                data-testid="stage-jersey-number"
              >
                {p.jersey}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 80, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 transform-gpu origin-bottom scale-[0.88] sm:scale-100"
              >
                <PlayerCutout p={p} />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-5 sm:right-5 flex flex-wrap sm:flex-nowrap items-end justify-between gap-2 sm:gap-3"
              >
                <div className="flex items-center gap-2.5 sm:gap-3 rounded-md bg-pink px-2.5 py-1.5 sm:px-3.5 sm:py-2 shadow-[0_10px_30px_rgba(234,27,132,0.5)] border border-pink/40 min-w-0">
                  <img
                    src="/rr-logo.png"
                    alt="RR Logo"
                    className="h-8 sm:h-10 w-auto max-w-[36px] sm:max-w-[44px] object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.4)] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-mono text-[8px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.25em] text-white/80 truncate">RR · TARGET FILE</div>
                    <div className="display text-xl sm:text-2xl text-white truncate">{p.short}</div>
                  </div>
                </div>
                <div className="rounded-sm border border-gold/50 bg-navy/80 px-2.5 py-1.5 sm:px-3 sm:py-2 text-right backdrop-blur shrink-0">
                  <div className="font-mono text-[8px] sm:text-[9px] tracking-[0.16em] sm:tracking-[0.2em] text-gold">{p.hand === "L" ? "LEFT" : "RIGHT"}-HANDED</div>
                  <div className="font-mono text-[11px] sm:text-xs text-white">{p.zone}</div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT — telemetry card */}
        <div className="glass relative !border-0 lg:!border-l">
          <AnimatePresence mode="wait">
            <motion.div
              key={key}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="p-4 sm:p-6 md:p-8"
            >
              {/* header */}
              <div className="flex flex-wrap items-start gap-3 sm:gap-4">
                <motion.div
                  whileHover={{ scale: 1.06, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  className="grid h-14 w-14 sm:h-16 sm:w-16 shrink-0 place-items-center rounded-md bg-gradient-to-br from-gold to-[#b77d0c] text-navy shadow-[0_0_24px_rgba(234,168,34,0.4)] cursor-pointer"
                  data-testid="stage-rank-badge"
                >
                  <div className="text-center leading-none">
                    <div className="font-mono text-[8px] sm:text-[9px] font-bold tracking-[0.2em]">RANK</div>
                    <div className="display text-2xl sm:text-3xl">#{p.rank}</div>
                  </div>
                </motion.div>
                <div className="min-w-0 flex-1">
                  <h2 className="display text-2xl sm:text-3xl md:text-[42px] text-white" data-testid="stage-player-name">{p.name}</h2>
                  <div className="mt-1.5 sm:mt-2 flex flex-wrap items-center gap-2 text-xs sm:text-[13px] text-slate-300">
                    <span data-testid="stage-player-role">{p.role}</span>
                    <span className="text-slate-600">/</span>
                    <span className="font-mono text-xs">AGE {p.age}</span>
                    <span className={cn("rounded-sm px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em]", ROUTE_STYLE[p.routeTier])} data-testid="stage-route-badge">
                      {p.route.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* why selected */}
              <div className="mt-5 sm:mt-6 border-l-2 border-pink pl-3.5 sm:pl-4" data-testid="stage-why-selected">
                <div className="label mb-1 sm:mb-1.5 flex items-center gap-2 !text-pink"><Quote className="h-3 w-3" /> The Clutch Verdict</div>
                <p className="text-base sm:text-[17px] font-semibold leading-snug text-white">{p.why}</p>
                <p className="mt-1 sm:mt-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-300">{p.verdict}</p>
              </div>

              {/* metrics */}
              <div className="mt-5 sm:mt-6 flex flex-col sm:grid sm:grid-cols-[auto_1fr] gap-3 sm:gap-4">
                <div className="flex flex-row sm:flex-col items-center justify-around sm:justify-center gap-3 rounded-lg border border-white/5 bg-navy-2/90 p-3">
                  <PdiGauge value={p.pdi} />
                  <div className="text-center text-[10px] leading-tight text-slate-400">Reliability<br className="hidden sm:inline" /> Index</div>
                </div>
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/5 bg-white/5">
                  <Metric
                    label={bat ? "HP Strike Rate" : "HP Economy"}
                    value={bat ? p.hp.toFixed(1) : p.hp.toFixed(2)}
                    sub={`Baseline ${bat ? p.base.toFixed(1) : p.base.toFixed(2)}`}
                    tone="pink"
                    testid="metric-hp"
                  />
                  <div className="bg-navy-2/90 p-3 sm:p-4" data-testid="metric-delta">
                    <div className="label !text-[9px] sm:!text-[10px]">{bat ? "Δ-SR Lift" : "Δ-Econ Hold"}</div>
                    <div className="mt-1.5 sm:mt-2 flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="font-mono text-xl sm:text-[26px] font-bold leading-none text-up">
                        {bat ? `+${d.toFixed(1)}` : `${(100 - dp).toFixed(1)}%`}
                      </span>
                      <span className="rounded-sm bg-up/15 px-1.5 py-0.5 font-mono text-[9px] sm:text-[10px] font-bold text-up ring-1 ring-up/40">
                        {bat ? `▲ ${dp}%` : `+${d.toFixed(2)} RPO`}
                      </span>
                    </div>
                    <div className="mt-1 sm:mt-1.5 text-[10px] sm:text-[11px] text-slate-400">{bat ? "Faster under pressure" : "Economy held vs baseline"}</div>
                  </div>
                  <Metric
                    label={bat ? "Death Dot %" : "Dot Ball %"}
                    value={`${p.dot.toFixed(1)}%`}
                    sub={bat ? "Overs 16–20 · lower is better" : "Under-pressure deliveries"}
                    tone="gold"
                    testid="metric-dot"
                  />
                  <Metric
                    label={bat ? "Pressure Gap" : "Wicket SR"}
                    value={bat ? `${(p.hp - 150).toFixed(0)}+` : (p.wktSr ?? 0).toFixed(1)}
                    sub={bat ? "SR above IPL 150 par" : "Balls per wicket"}
                    testid="metric-extra"
                  />
                </div>
              </div>

              {/* radar + moment */}
              <div className="mt-6 grid gap-4 md:grid-cols-[1.15fr_1fr]">
                <div className="rounded-lg border border-white/5 bg-navy-2/70 p-3" data-testid="stage-radar">
                  <div className="label px-1">Telemetry Polygon · vs IPL Avg</div>
                  <div className="h-[230px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radar} outerRadius="68%">
                        <PolarGrid stroke="rgba(255,255,255,0.1)" />
                        <PolarAngleAxis dataKey="axis" tick={{ fill: "#94A3B8", fontSize: 9, fontFamily: "JetBrains Mono Variable" }} />
                        <Radar name="IPL Avg" dataKey="avg" stroke="#64748B" fill="#64748B" fillOpacity={0.15} />
                        <Radar name={p.short} dataKey="player" stroke="#EA1B84" fill="#EA1B84" fillOpacity={0.35} strokeWidth={2} />
                        <Legend wrapperStyle={{ fontSize: 10, fontFamily: "JetBrains Mono Variable" }} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="rounded-lg border border-gold/25 bg-gradient-to-br from-gold/10 to-transparent p-4 transition-all duration-200 hover:border-gold/60 hover:shadow-[0_0_20px_rgba(234,168,34,0.15)]" data-testid="stage-signature-moment">
                    <div className="label flex items-center gap-2 !text-gold"><Flame className="h-3 w-3" /> Signature Pressure Moment</div>
                    <div className="display mt-2 text-3xl text-white">{p.moment.stat}</div>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-slate-300">{p.moment.context}</p>
                  </div>
                  <div className="rounded-lg border border-pink/25 bg-pink/[0.06] p-4 transition-all duration-200 hover:border-pink/60 hover:shadow-[0_0_20px_rgba(234,27,132,0.15)]" data-testid="stage-squad-fit">
                    <div className="flex items-center justify-between">
                      <div className="label flex items-center gap-2 !text-pink"><MapPin className="h-3 w-3" /> RR Squad Fit · SMS Jaipur</div>
                      <img src="/rr-logo.png" alt="RR" className="h-6 w-auto object-contain drop-shadow-[0_0_8px_rgba(234,27,132,0.4)]" />
                    </div>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-slate-200">{p.fit}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-slate-500">
                <Zap className="h-3 w-3 text-gold" /> HIGH-PRESSURE = RRR ≥ 10, OVERS 16–20 OR 3+ WKTS DOWN · IPL 2022–2026 SAMPLE
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
