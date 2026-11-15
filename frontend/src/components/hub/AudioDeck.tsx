import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext };

export default function AudioDeck() {
  // Audio is ON by default as requested ("make audio always on while opening it")
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const ambienceRef = useRef<AudioBufferSourceNode | null>(null);
  const anthemRef = useRef<HTMLAudioElement | null>(null);
  const playCountRef = useRef(0);
  const hasTriggeredRef = useRef(false);

  const initAudio = useCallback(() => {
    try {
      const AudioContextClass = window.AudioContext || (window as AudioWindow).webkitAudioContext;
      if (!AudioContextClass) return;

      if (!contextRef.current) {
        const context = new AudioContextClass();
        contextRef.current = context;

        const master = context.createGain();
        master.gain.value = isMuted ? 0 : 0.28;
        master.connect(context.destination);
        masterRef.current = master;

        // Procedural ambient crowd noise with gentle low-pass filtering
        const buffer = context.createBuffer(1, context.sampleRate * 2.5, context.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i += 1) {
          data[i] = (Math.random() * 2 - 1) * 0.12;
        }

        const source = context.createBufferSource();
        const filter = context.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 540;

        source.buffer = buffer;
        source.loop = true;
        source.connect(filter).connect(master);
        source.start();
        ambienceRef.current = source;
      }

      if (contextRef.current.state === "suspended") {
        void contextRef.current.resume();
      }

      setIsPlaying(true);
    } catch {
      // Audio autoplay gracefully handled
    }
  }, [isMuted]);

  // Schedule IPL Anthem to play 5 seconds after entry, exactly 2 times and then stop
  useEffect(() => {
    const audio = new Audio("/ipl-anthem.mp3");
    audio.loop = false; // Must NOT loop indefinitely
    audio.volume = 0.55;
    anthemRef.current = audio;

    const handleEnded = () => {
      playCountRef.current += 1;
      // Play exactly 2 times total
      if (playCountRef.current < 2 && anthemRef.current && !isMuted) {
        anthemRef.current.currentTime = 0;
        anthemRef.current.play().catch(() => {});
      } else {
        // Permanently stop after 2 plays
        if (anthemRef.current) {
          anthemRef.current.pause();
        }
      }
    };

    audio.addEventListener("ended", handleEnded);

    const playAnthem = () => {
      if (!anthemRef.current || isMuted || playCountRef.current >= 2) return;
      hasTriggeredRef.current = true;
      anthemRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // If browser strictly blocks unprompted autoplay, play on very first touch/scroll
          const playOnGesture = () => {
            if (anthemRef.current && !isMuted && playCountRef.current < 2) {
              anthemRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
            }
            window.removeEventListener("click", playOnGesture);
            window.removeEventListener("touchstart", playOnGesture);
            window.removeEventListener("scroll", playOnGesture);
          };
          window.addEventListener("click", playOnGesture, { once: true });
          window.addEventListener("touchstart", playOnGesture, { once: true });
          window.addEventListener("scroll", playOnGesture, { once: true });
        });
    };

    // Trigger after 5 seconds
    const timer = setTimeout(() => {
      playAnthem();
    }, 5000);

    return () => {
      clearTimeout(timer);
      audio.removeEventListener("ended", handleEnded);
      if (anthemRef.current) {
        anthemRef.current.pause();
        anthemRef.current.src = "";
      }
    };
  }, [isMuted]);

  // Auto-start crowd on mount + resume on first user interaction if blocked by browser policy
  useEffect(() => {
    initAudio();

    const resumeOnInteraction = () => {
      if (contextRef.current && contextRef.current.state === "suspended") {
        void contextRef.current.resume();
      } else if (!contextRef.current) {
        initAudio();
      }
    };

    const events = ["click", "keydown", "touchstart", "scroll", "pointerdown"];
    events.forEach((ev) => window.addEventListener(ev, resumeOnInteraction, { once: true }));

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, resumeOnInteraction));
    };
  }, [initAudio]);

  // Update volume when mute/unmute changes
  useEffect(() => {
    if (masterRef.current && contextRef.current) {
      const now = contextRef.current.currentTime;
      masterRef.current.gain.setTargetAtTime(isMuted ? 0 : 0.28, now, 0.08);
    }
    if (anthemRef.current) {
      anthemRef.current.muted = isMuted;
      // Only resume if within the 2-play limit
      if (!isMuted && anthemRef.current.paused && playCountRef.current < 2 && hasTriggeredRef.current) {
        anthemRef.current.play().catch(() => {});
      }
    }
  }, [isMuted]);

  // Auction chime reaction
  useEffect(() => {
    const reactToBid = () => {
      const context = contextRef.current;
      const master = masterRef.current;
      if (isMuted || !context || !master) return;
      try {
        const now = context.currentTime;
        const reaction = context.createOscillator();
        const envelope = context.createGain();
        reaction.type = "triangle";
        reaction.frequency.setValueAtTime(220, now);
        reaction.frequency.exponentialRampToValueAtTime(520, now + 0.18);
        envelope.gain.setValueAtTime(0.001, now);
        envelope.gain.exponentialRampToValueAtTime(0.12, now + 0.03);
        envelope.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        reaction.connect(envelope).connect(master);
        reaction.start(now);
        reaction.stop(now + 0.45);
      } catch {
        // Safe chirp
      }
    };

    window.addEventListener("auction-bid", reactToBid);
    return () => window.removeEventListener("auction-bid", reactToBid);
  }, [isMuted]);

  const toggleMute = () => {
    initAudio();
    setIsMuted((prev) => !prev);
  };

  return (
    <div
      className="fixed top-16 sm:top-20 right-3 sm:right-5 z-50 flex items-center gap-2"
      data-testid="crowd-audio-control"
    >
      <button
        type="button"
        onClick={toggleMute}
        data-testid="crowd-audio-toggle"
        aria-pressed={!isMuted}
        aria-label={isMuted ? "Unmute crowd audio" : "Mute crowd audio"}
        className={cn(
          "group relative flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-all duration-300 backdrop-blur-md cursor-pointer",
          !isMuted
            ? "border-gold bg-navy/90 text-gold shadow-[0_0_20px_rgba(234,168,34,0.5)] hover:scale-108 hover:shadow-[0_0_28px_rgba(234,168,34,0.8)]"
            : "border-white/15 bg-navy/80 text-slate-400 hover:border-white/30 hover:text-white hover:scale-105",
        )}
      >
        {/* Animated Sound Waves Ring when unmuted/active */}
        {!isMuted && isPlaying && (
          <span className="anim-beacon-wave absolute inset-0 -z-10 rounded-full border border-gold/70" />
        )}

        {!isMuted ? (
          <Volume2 className="h-4 w-4 sm:h-5 sm:w-5 text-gold transition-transform group-hover:scale-110" />
        ) : (
          <VolumeX className="h-4 w-4 sm:h-5 sm:w-5 text-slate-400 transition-transform group-hover:scale-110" />
        )}
      </button>

      {/* Floating Status Pill on Hover */}
      <span className="pointer-events-none absolute right-12 sm:right-14 whitespace-nowrap rounded-md border border-white/10 bg-navy/90 px-2 sm:px-2.5 py-0.5 sm:py-1 font-mono text-[8px] sm:text-[9px] tracking-wider text-slate-300 opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 sm:opacity-0">
        {!isMuted ? "AUDIO LIVE · TAP TO MUTE" : "MUTED · TAP TO UNMUTE"}
      </span>
    </div>
  );
}
