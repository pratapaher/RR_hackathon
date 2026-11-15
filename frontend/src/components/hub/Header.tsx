import { FileDown } from "lucide-react";

export const PDF_URL = "/RR-SupeRR-Selector-S2-Methodology.pdf";

export default function Header() {
  const ticker = [
    "SKY +34.3 ΔSR · PDI 88%",
    "BUMRAH 6.78 HP ECON · 44.8% DOTS",
    "SHASHANK +35.7 ΔSR · PRIORITY TARGET",
    "PATHIRANA WKT SR 11.4",
    "KLAASEN 198.8 HP SR",
    "SANTNER 41.2% DOTS · JAIPUR FIT",
    "ARSHDEEP · INDIAN DEATH PARTNER FOR SANDEEP",
    "RINKU · RRR > 11 CHASE MASTER",
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-pink/20 bg-navy/80 backdrop-blur-md" data-testid="site-header">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-4 py-3 md:px-8">
        <div className="flex items-center gap-3 sm:gap-3.5">
          <div className="relative flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-pointer">
            <img
              src="/rr-logo.png"
              alt="Rajasthan Royals"
              className="h-14 sm:h-16 w-auto max-w-[68px] sm:max-w-[78px] object-contain drop-shadow-[0_0_20px_rgba(234,27,132,0.7)]"
            />
          </div>
          <div className="leading-tight">
            <div className="display text-base sm:text-lg text-white" data-testid="app-title">
              SupeRR Selector <span className="text-pink">S2</span>
            </div>
            <div className="label !text-[9px] sm:!text-[10px]">IPL 2027 · Auction Intelligence Hub</div>
          </div>
        </div>
        <div className="relative mx-4 hidden flex-1 overflow-hidden lg:block [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="anim-ticker flex w-max gap-10 whitespace-nowrap font-mono text-[11px] tracking-[0.15em] text-slate-300">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full border border-up/30 bg-up/10 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-up sm:flex" data-testid="live-badge">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-up" /> LIVE MODEL
          </span>
          <a
            href={PDF_URL}
            download
            className="hidden items-center gap-2 rounded-md border border-white/15 px-3 py-2 font-mono text-[11px] tracking-[0.12em] text-white transition-colors duration-200 hover:border-gold hover:text-gold md:flex"
            data-testid="header-download-methodology"
          >
            <FileDown className="h-3.5 w-3.5" /> METHODOLOGY
          </a>
        </div>
      </div>
    </header>
  );
}
