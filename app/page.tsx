"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/* ---------- helpers ---------- */

function useImageLoaded(src: string) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const img = new window.Image();
    img.onload = () => setOk(true);
    img.src = src;
  }, [src]);
  return ok;
}

function ImageSlot({ src, className = "", contain = false }: { src: string; className?: string; contain?: boolean }) {
  const ok = useImageLoaded(src);
  if (!ok) {
    return (
      <div className={`flex items-center justify-center rounded-2xl border-2 border-dashed border-white/50 text-sm text-white/70 ${className}`}>
        your photo here
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className={`rounded-2xl ${contain ? "object-contain" : "object-cover"} ${className}`} />;
}

function DiscordLogo() {
  return (
    <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white p-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/discord.png" alt="Discord" className="h-full w-full object-contain" />
    </div>
  );
}

function CountUp({ to, active, duration = 2000 }: { to: number; active: boolean; duration?: number }) {
  const [val, setVal] = useState(0);
  const valRef = useRef(0);

  useEffect(() => {
    valRef.current = val;
  }, [val]);

  useEffect(() => {
    if (!active) {
      // wait until the slide has finished sliding away, then reset quietly
      const t = setTimeout(() => setVal(0), 900);
      return () => clearTimeout(t);
    }
    const from = valRef.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(from + (to - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, to, duration]);

  return <>{val.toLocaleString()}</>;
}

const confettiColors = ["#f472b6", "#c084fc", "#818cf8", "#60a5fa", "#ffffff", "#e879f9"];

function Confetti() {
  const [pieces] = useState(() =>
    Array.from({ length: 45 }, () => ({
      left: Math.random() * 100,
      delay: Math.random() * 1.5,
      duration: 2.5 + Math.random() * 2,
      size: 6 + Math.random() * 8,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
    }))
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`@keyframes confetti-fall { from { transform: translateY(-10vh) rotate(0deg); opacity: 1; } to { transform: translateY(110vh) rotate(720deg); opacity: 0.9; } }`}</style>
      {pieces.map((p, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            top: 0,
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.5,
            background: p.color,
            animation: `confetti-fall ${p.duration}s ${p.delay}s linear forwards`,
          }}
        />
      ))}
    </div>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <div className="flex justify-center gap-1 text-4xl">
      {[0, 1, 2, 3, 4].map((n) => {
        const fill = Math.max(0, Math.min(1, value - n));
        return (
          <span key={n} className="relative inline-block text-white/30">
            ★
            <span
              className="absolute left-0 top-0 overflow-hidden whitespace-nowrap text-yellow-300"
              style={{ width: `${fill * 100}%` }}
            >
              ★
            </span>
          </span>
        );
      })}
    </div>
  );
}

function Censor({ text }: { text: string }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="relative mt-6 inline-block overflow-hidden rounded-lg">
      <p className="px-4 py-3 text-3xl font-bold">“{text}”</p>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setRevealed(true);
        }}
        className={`absolute inset-0 flex items-center justify-center bg-black text-sm text-white/60 transition-transform duration-700 ease-in-out ${
          revealed ? "translate-x-full" : ""
        }`}
      >
        tap to reveal
      </button>
    </div>
  );
}

function Quiz() {
  const options = [96, 141, 230];
  const answer = 141;
  const [picked, setPicked] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);

  const pick = (n: number) => {
    if (picked !== null) return;
    setPicked(n);
    setTimeout(() => setReveal(true), 900);
  };

  return (
    <div className="w-full">
      <p className="mb-2 text-lg opacity-80">yandere time</p>
      <h1 className="mb-8 text-3xl font-extrabold">how many pictures do i have of you</h1>
      <div className="flex flex-col gap-3">
        {options.map((n) => {
          let style = "bg-white/20";
          let icon = "";
          if (picked === n) {
            style = n === answer ? "bg-green-500" : "bg-red-500";
            icon = n === answer ? " ✓" : " ✗";
          } else if (reveal && n === answer) {
            style = "bg-green-500";
            icon = " ✓";
          }
          return (
            <button
              key={n}
              onClick={(e) => {
                e.stopPropagation();
                pick(n);
              }}
              className={`rounded-xl px-6 py-4 text-2xl font-bold transition-colors duration-300 ${style}`}
            >
              {n}
              {icon}
            </button>
          );
        })}
      </div>
      <p className={`mt-8 text-4xl font-extrabold transition-opacity duration-700 ${reveal ? "opacity-100" : "opacity-0"}`}>
        {answer} pictures and dont u forget it
      </p>
    </div>
  );
}



/* ---------- your slides (edit text here) ---------- */

const slides: { bg: string; render: (active: boolean) => ReactNode }[] = [
  {
    bg: "from-fuchsia-500 to-purple-700",
    render: () => (
      <>
        <p className="mb-2 text-lg opacity-80">our relationship together</p>
        <h1 className="mb-6 text-7xl font-extrabold">2025-6</h1>
        <ImageSlot src="/photos/us1.jpeg" contain className="h-auto max-h-64 w-auto max-w-full" />
      </>
    ),
  },
  {
    bg: "from-purple-500 to-indigo-700",
    render: (active) => (
      <>
        {active && <Confetti />}
        <p className="mb-2 text-lg opacity-80">we’ve been together for</p>
        <h1 className="mb-1 text-7xl font-extrabold">
          <CountUp to={416} active={active} />
        </h1>
        <p className="mb-6 text-2xl">days</p>
        <ImageSlot src="/photos/us2.jpeg" contain className="h-auto max-h-56 w-auto max-w-full" />
      </>
    ),
  },
  {
    bg: "from-indigo-500 to-blue-700",
    render: (active) => (
      <>
        <DiscordLogo />
        <p className="mb-2 text-lg opacity-80">we've sent...</p>
        <h1 className="mb-2 text-6xl font-extrabold">
          <CountUp to={26952} active={active} />
        </h1>
        <p className="text-xl">discord messages to each other</p>
      </>
    ),
  },
  {
    bg: "from-violet-500 to-fuchsia-700",
    render: (active) => (
      <>
        <div className="mb-4 text-6xl">🎙️</div>
        <p className="mb-2 text-lg opacity-80">you've sent me...</p>
        <h1 className="mb-2 text-7xl font-extrabold">
          <CountUp to={37} active={active} />
        </h1>
        <p className="text-xl">voice messages</p>
      </>
    ),
  },
  {
    bg: "from-blue-500 to-pink-600",
    render: () => (
      <>
        <p className="mb-6 text-2xl font-bold">the first gif (and message) you ever sent me</p>
        <ImageSlot src="/photos/first-gif.gif" contain className="mb-6 h-auto max-h-80 w-auto max-w-full" />
        <p className="text-3xl font-extrabold">9-3-2025</p>
      </>
    ),
  },
  {
    bg: "from-pink-500 to-purple-800",
    render: () => (
      <>
        <h1 className="mb-8 text-3xl font-extrabold">we have great movie taste!!</h1>
        <p className="mb-1 text-lg opacity-80">our least favorite</p>
        <p className="mb-2 text-3xl font-bold">grave of the fireflies </p>
        <Stars value={5} />
        <p className="mb-1 mt-10 text-lg opacity-80">our favorite one ever!</p>
        <p className="mb-2 text-3xl font-bold">war of the worlds</p>
        <Stars value={0.5} />
      </>
    ),
  },
  {
    bg: "from-blue-600 to-purple-900",
    render: () => (
      <>
        <p className="text-lg opacity-80">our "favorite" inside joke</p>
        <Censor text="you is you in dic in apple pie." />
      </>
    ),
  },
  {
    bg: "from-fuchsia-500 to-pink-700",
    render: () => <Quiz />,
  },
];

/* ---------- the page ---------- */

export default function Home() {
  const [i, setI] = useState(0);

  const next = () => setI((n) => Math.min(n + 1, slides.length - 1));
  const prev = () => setI((n) => Math.max(n - 1, 0));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.clientY - rect.top < rect.height / 2) prev();
    else next();
  };

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-black">
      <style>{`
        @keyframes bg-shift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        .animated-bg { background-size: 300% 300%; animation: bg-shift 12s ease-in-out infinite; }
        @keyframes orb-a { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,70px) scale(1.25); } }
        @keyframes orb-b { 0%,100% { transform: translate(0,0) scale(1.1); } 50% { transform: translate(-60px,-50px) scale(0.9); } }
        @keyframes orb-c { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-30px,60px) scale(1.3); } }
      `}</style>

      {/* fullscreen gradients that crossfade as you move between slides */}
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`animated-bg fixed inset-0 bg-gradient-to-br ${s.bg} transition-opacity duration-[1500ms] ease-in-out`}
          style={{ opacity: idx === i ? 1 : 0 }}
        />
      ))}

      {/* floating blobs, one set for the whole screen */}
      <div className="pointer-events-none fixed -left-16 -top-10 h-64 w-64 rounded-full bg-white/25 blur-3xl" style={{ animation: "orb-a 9s ease-in-out infinite" }} />
      <div className="pointer-events-none fixed -bottom-16 -right-16 h-72 w-72 rounded-full bg-pink-300/30 blur-3xl" style={{ animation: "orb-b 11s ease-in-out infinite" }} />
      <div className="pointer-events-none fixed left-1/3 top-1/2 h-40 w-40 rounded-full bg-blue-300/30 blur-3xl" style={{ animation: "orb-c 13s ease-in-out infinite" }} />

      <div onClick={handleTap} className="relative h-dvh w-full max-w-md cursor-pointer overflow-hidden text-white">
        {slides.map((s, idx) => (
          <div
            key={idx}
            className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center transition-transform duration-700 ease-in-out"
            style={{ transform: `translateY(${(idx - i) * 100}%)` }}
          >
            {s.render(idx === i)}
          </div>
        ))}

        <div className="pointer-events-none absolute left-4 right-4 top-4 z-30 flex gap-1">
          {slides.map((_, idx) => (
            <div key={idx} className="h-1 flex-1 rounded bg-white/30">
              <div className={`h-full rounded bg-white ${idx <= i ? "w-full" : "w-0"}`} />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}