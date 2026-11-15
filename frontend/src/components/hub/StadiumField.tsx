import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { PLAYERS, type Mode, type Player } from "@/data/players";
import { cn } from "@/lib/utils";

const TILT = 56;

const EMBERS = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37) % 100,
  bottom: (i * 13) % 30,
  dx: `${((i * 23) % 60) - 30}px`,
  dur: `${7 + (i % 5) * 1.7}s`,
  delay: `${(i * 0.53) % 7}s`,
  size: 2 + (i % 3),
}));

function Token({
  p,
  active,
  lit,
  dim,
  onPick,
}: {
  p: Player;
  active: boolean;
  lit: boolean;
  dim: boolean;
  onPick: (p: Player) => void;
}) {
  const handlePick = () => {
    onPick(p);
    window.dispatchEvent(new CustomEvent("auction-bid"));
    // Smoothly slide down to the player's detailed stats card
    document.getElementById("player-stage")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.div
      className="absolute"
      style={{ transformStyle: "preserve-3d" }}
      initial={false}
      animate={{ left: `${p.pos[0]}%`, top: `${p.pos[1]}%` }}
      transition={{ type: "spring", stiffness: 70, damping: 16, delay: p.rank * 0.035 }}
    >
      {/* ground shadow + spotlight ring */}
      <div className="absolute -left-5 -top-5 h-10 w-10 rounded-full bg-black/50 blur-[3px]" />
      {lit && (
        <div className="anim-spot absolute -left-6 -top-6 h-12 w-12 rounded-full border-2 border-gold shadow-[0_0_18px_rgba(234,168,34,0.7)]" />
      )}

      {/* billboard: stands up off the turf */}
      <button
        type="button"
        onMouseEnter={() => onPick(p)}
        onFocus={() => onPick(p)}
        onClick={handlePick}
        data-testid={`player-token-${p.rank}`}
        aria-label={`Inspect ${p.name}`}
        className={cn(
          "group absolute bottom-0 left-0 flex origin-bottom -translate-x-1/2 flex-col items-center cursor-pointer transition-[opacity,filter] duration-300",
          dim && "opacity-35 saturate-50 hover:opacity-100 hover:saturate-100",
        )}
        style={{ transform: `translateX(-50%) rotateX(-${TILT}deg)` }}
      >
        <span
          className={cn(
            "mb-1 whitespace-nowrap rounded-sm px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.08em] transition-all duration-200 sm:text-[10px]",
            active
              ? "bg-white text-navy shadow-md ring-1 ring-white"
              : lit
                ? "bg-gold text-navy shadow-sm ring-1 ring-gold/80"
                : "bg-navy/85 text-white ring-1 ring-white/15 group-hover:ring-pink/60",
          )}
        >
          {p.short.toUpperCase()}
        </span>
        <span
          className={cn(
            "relative grid h-9 w-9 place-items-center rounded-full font-heading text-[15px] font-black text-white transition-all duration-200 group-hover:scale-110 sm:h-11 sm:w-11 sm:text-lg",
            active
              ? "scale-110 bg-white text-pink shadow-[0_0_30px_rgba(255,255,255,0.8),0_0_20px_rgba(234,27,132,0.8)]"
              : lit
                ? "bg-gold text-navy shadow-[0_0_26px_rgba(234,168,34,0.8)]"
                : "bg-pink shadow-[0_0_22px_rgba(234,27,132,0.7)] group-hover:shadow-[0_0_28px_rgba(234,27,132,0.9)]",
          )}
        >
          <span className={active ? "text-pink" : lit ? "text-navy" : ""}>{p.rank}</span>
          <span className="absolute inset-0 rounded-full ring-2 ring-white/30 group-hover:ring-white/60" />
        </span>
        <span className="h-4 w-px bg-gradient-to-b from-white/70 to-transparent" />
      </button>
    </motion.div>
  );
}

export default function StadiumField({
  mode,
  onMode,
  selected,
  onPick,
  lit,
}: {
  mode: Mode;
  onMode: (m: Mode) => void;
  selected: Player;
  onPick: (p: Player) => void;
  lit: number[];
}) {
  const players = PLAYERS[mode];
  const camZ = (selected.pos[0] - 50) * -0.06;

  return (
    <section className="relative mx-auto mt-8 sm:mt-10 max-w-[1440px] px-3 sm:px-4 md:px-8" data-testid="stadium-section">
      <div className="relative overflow-hidden rounded-xl border border-pink/20 bg-[radial-gradient(ellipse_at_50%_0%,#351318_0%,#090909_70%)] shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
        {/* Floodlights */}
        {[
          "left-[6%] top-6",
          "right-[6%] top-6",
        ].map((pos, i) => (
          <div key={i} className={cn("anim-flood pointer-events-none absolute z-0", pos)} style={{ animationDelay: `${i * 2.4}s` }}>
            <div className="grid grid-cols-4 gap-1 rounded-sm bg-slate-800/80 p-1.5 ring-1 ring-white/10 shadow-[0_0_15px_rgba(255,255,255,0.2)]">
              {Array.from({ length: 8 }).map((_, j) => (
                <span key={j} className="h-1.5 w-2.5 rounded-[1px] bg-white shadow-[0_0_8px_#fff]" />
              ))}
            </div>
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,244,214,0.35),transparent_65%)]" />
            <div
              className={cn(
                "absolute top-4 h-[520px] w-40 origin-top bg-gradient-to-b from-white/10 to-transparent blur-xl",
                i === 0 ? "left-0 rotate-[-28deg]" : "right-0 rotate-[28deg]",
              )}
            />
          </div>
        ))}

        {/* Embers */}
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {EMBERS.map((e, i) => (
            <span
              key={i}
              className="anim-ember absolute rounded-full bg-gold shadow-[0_0_6px_#EAA822]"
              style={
                {
                  left: `${e.left}%`,
                  bottom: `${e.bottom}%`,
                  width: e.size,
                  height: e.size,
                  "--dx": e.dx,
                  "--dur": e.dur,
                  "--delay": e.delay,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* Centered Broadcast Header & Squad Toggle */}
        <div className="relative z-20 flex flex-col items-center gap-3.5 px-4 pt-6 md:pt-8">
          <div className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-slate-300 uppercase select-none">
            Sawai Mansingh Stadium · Jaipur · Tactical Deployment
          </div>
          <div className="metal relative flex rounded-full p-1 shadow-[0_8px_24px_rgba(0,0,0,0.6)]" role="tablist" data-testid="squad-toggle">
            {(
              [
                ["bat", "🏏", "Top 10 Clutch Batters"],
                ["bowl", "🎯", "Top 10 High-Pressure Bowlers"],
              ] as const
            ).map(([m, e, l]) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => onMode(m)}
                data-testid={`toggle-${m === "bat" ? "batters" : "bowlers"}`}
                className={cn(
                  "relative z-10 flex items-center gap-2 rounded-full px-4 py-2 font-heading text-[11px] font-bold uppercase tracking-[0.08em] transition-colors duration-200 cursor-pointer sm:px-6 sm:text-sm",
                  mode === m ? "text-white" : "text-slate-400 hover:text-white",
                )}
              >
                {mode === m && (
                  <motion.span
                    layoutId="toggle-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-[#ff3d9c] to-pink shadow-[0_0_24px_rgba(234,27,132,0.8),inset_0_1px_0_rgba(255,255,255,0.4)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span>{e}</span>
                <span>{l}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 3D Field */}
        <div className="relative z-20 flex justify-center px-2 pb-4 pt-2" style={{ perspective: "1400px" }}>
          <motion.div
            className="relative mt-[-4%] mb-[-14%] aspect-square w-[min(94vw,760px)] transform-gpu"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateX: TILT, rotateZ: camZ, y: 0 }}
            transition={{ type: "spring", stiffness: 40, damping: 14 }}
            data-testid="cricket-field"
          >
            {/* Boundary cushion */}
            <div className="absolute inset-0 rounded-full bg-[#06180e] shadow-[0_0_0_10px_#111111,0_0_0_12px_rgba(215,25,32,0.6),0_40px_80px_rgba(0,0,0,0.7)]" />
            
            {/* Turf stripes */}
            <div
              className="absolute inset-[2%] overflow-hidden rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.08), transparent 60%), repeating-linear-gradient(0deg, #0A2A18 0 6.25%, #124729 6.25% 12.5%)",
              }}
            />
            
            {/* Boundary rope */}
            <div className="absolute inset-[3.5%] rounded-full border-[3px] border-white/70 shadow-[0_0_12px_rgba(255,255,255,0.3)]" />
            
            {/* 30-yard ring */}
            <div className="absolute inset-[24%] rounded-full border-2 border-dashed border-white/55" />
            
            {/* Inner circle */}
            <div className="absolute inset-[42%] rounded-full border border-white/20" />
            
            {/* Pitch */}
            <div className="absolute left-1/2 top-1/2 h-[26%] w-[5.5%] -translate-x-1/2 -translate-y-1/2 rounded-[2px] bg-gradient-to-b from-[#c8a46a] via-[#d8b77e] to-[#c09a5e] shadow-[0_0_30px_rgba(216,183,126,0.35)]">
              {/* Creases */}
              {["top-[9%]", "bottom-[9%]"].map((c) => (
                <div key={c} className={cn("absolute -left-[60%] -right-[60%] h-[2px] bg-white", c)} />
              ))}
              {["top-[3%]", "bottom-[3%]"].map((c) => (
                <div key={c} className={cn("absolute left-[8%] right-[8%] h-[2px] bg-white/90", c)} />
              ))}
              {["top-[1%]", "bottom-[1%]"].map((c) => (
                <div key={c} className={cn("absolute left-1/2 flex -translate-x-1/2 gap-[2px]", c)}>
                  {[0, 1, 2].map((s) => (
                    <span key={s} className="h-1 w-[2px] bg-white" />
                  ))}
                </div>
              ))}
            </div>

            {/* RR logo on turf */}
            <div className="pointer-events-none absolute left-[67%] top-[46%] font-heading text-5xl font-black text-white/[0.06] select-none">
              RR
            </div>

            {/* Player Tokens */}
            {players.map((p) => (
              <Token
                key={p.rank}
                p={p}
                active={selected.rank === p.rank && selected.mode === mode}
                lit={lit.includes(p.rank)}
                dim={lit.length > 0 && !lit.includes(p.rank)}
                onPick={onPick}
              />
            ))}
          </motion.div>
        </div>

        {/* Footer Ribbon */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 bg-navy/60 px-4 sm:px-6 py-3 font-mono text-[10px] tracking-[0.14em] text-slate-400">
          <span data-testid="field-zone-label" className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gold animate-ping" />
            <span>{selected.name.toUpperCase()}</span>
            <span>·</span>
            <span className="text-gold">{selected.zone.toUpperCase()}</span>
          </span>
          <span className="hidden sm:inline">HOVER OR TAP A TOKEN TO INSPECT · 80M STRAIGHT · 75M SQUARE</span>
        </div>
      </div>
    </section>
  );
}
