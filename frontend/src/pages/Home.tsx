import { useState } from "react";
import { motion } from "motion/react";
import { FileDown } from "lucide-react";
import Header, { PDF_URL } from "@/components/hub/Header";
import FastScanHud from "@/components/hub/FastScanHud";
import StadiumField from "@/components/hub/StadiumField";
import PlayerStage from "@/components/hub/PlayerStage";
import PressureSimulator from "@/components/hub/PressureSimulator";
import AuctionRoom from "@/components/hub/AuctionRoom";
import AudioDeck from "@/components/hub/AudioDeck";
import { Toaster } from "@/components/ui/sonner";
import { PLAYERS, spotlight, type FilterKey, type Mode, type Player } from "@/data/players";

export default function Home() {
  const [mode, setMode] = useState<Mode>("bat");
  const [filter, setFilter] = useState<FilterKey | null>(null);
  const [selected, setSelected] = useState<Player>(PLAYERS.bat[0]);
  const lit = spotlight(mode, filter);

  const changeMode = (m: Mode) => {
    setMode(m);
    const s = spotlight(m, filter);
    setSelected(PLAYERS[m][(s[0] ?? 1) - 1]);
  };
  const changeFilter = (f: FilterKey | null) => {
    setFilter(f);
    const s = spotlight(mode, f);
    if (s.length) setSelected(PLAYERS[mode][s[0] - 1]);
  };

  return (
    <div className="min-h-screen overflow-x-hidden pb-32">
      <Header />
      <AudioDeck />
      <FastScanHud mode={mode} filter={filter} onFilter={changeFilter} />
      <StadiumField mode={mode} onMode={changeMode} selected={selected} onPick={setSelected} lit={lit} />
      <PlayerStage p={selected} />
      <PressureSimulator />
      <AuctionRoom />

      {/* GRAND FOOTER SHOWCASE */}
      <footer className="relative mt-32 border-t border-pink/20 bg-gradient-to-b from-[#140610] via-[#090909] to-[#040404] px-4 pt-20 pb-16 md:px-8 overflow-hidden">
        {/* Radiating Ambient Gradient Glow behind floating RR Logo */}
        <div className="pointer-events-none absolute left-1/2 top-16 h-72 w-[min(90vw,600px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(234,27,132,0.45)_0%,rgba(234,168,34,0.22)_40%,transparent_70%)] blur-3xl opacity-90" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          {/* Floating Large Rajasthan Royals Emblem */}
          <motion.div
            animate={{
              y: [-10, 10, -10],
              rotateZ: [-1, 1, -1],
            }}
            transition={{
              duration: 6.5,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            className="relative flex items-center justify-center cursor-pointer"
          >
            <img
              src="/rr-logo.png"
              alt="Rajasthan Royals Official Emblem"
              className="h-36 sm:h-44 md:h-52 w-auto object-contain drop-shadow-[0_20px_50px_rgba(234,27,132,0.65),0_0_30px_rgba(234,168,34,0.35)]"
            />
          </motion.div>

          {/* Franchise Title & Hub Identity */}
          <h2 className="display mt-6 text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-wider">
            RAJASTHAN <span className="text-pink">ROYALS</span>
          </h2>
          <p className="mt-2 font-mono text-xs sm:text-sm font-bold tracking-[0.2em] text-gold uppercase">
            SUPERR SELECTOR S2 · IPL 2027 AUCTION INTELLIGENCE HUB
          </p>

          <p className="mt-4 max-w-xl text-xs sm:text-sm leading-relaxed text-slate-300 font-sans">
            Engineered exclusively for franchise scouting & auction war room strategy. Ground-calibrated to Sawai Mansingh Stadium's 80m dimensions and tested through high-leverage deliveries.
          </p>

          {/* Tactical Badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 font-mono text-[10px] tracking-widest text-slate-400">
            <span className="rounded-full border border-pink/30 bg-pink/10 px-3 py-1 text-pink">
              ★ HALLA BOL
            </span>
            <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-gold">
              SAWAI MANSINGH STADIUM · JAIPUR
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300">
              POSITIVE Δ-LIFT VERIFIED
            </span>
          </div>

          {/* Final Copyright / Disclaimer */}
          <div className="mt-12 w-full border-t border-white/10 pt-6 font-mono text-[10px] tracking-[0.16em] text-slate-500">
            © 2027 RAJASTHAN ROYALS · FORGED IN PINK & BLUE · FOR FRANCHISE INTEL EVALUATION ONLY
          </div>
        </div>
      </footer>

      <a
        href={PDF_URL}
        download
        data-testid="btn-download-methodology"
        className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 sm:gap-3 rounded-full border border-gold/40 bg-navy/90 py-1.5 pl-1.5 pr-3.5 sm:py-2 sm:pl-2 sm:pr-5 shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_30px_rgba(234,27,132,0.25)] backdrop-blur-md transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-gold"
      >
        <span className="grid h-8 w-8 sm:h-10 sm:w-10 place-items-center rounded-full bg-gradient-to-br from-pink to-[#b3105f] text-white transition-transform duration-200 group-hover:scale-105">
          <FileDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
        <span className="leading-tight">
          <span className="block font-mono text-[8px] sm:text-[9px] tracking-[0.2em] text-gold">OFFICIAL REPORT</span>
          <span className="block font-heading text-xs sm:text-sm font-bold uppercase text-white">Methodology PDF</span>
        </span>
      </a>
      <Toaster richColors />
    </div>
  );
}
