"use client";

import { useState } from "react";

const slides = [
  { bg: "from-pink-500 to-rose-700", small: "Our year together", big: "2026", caption: "Let's look back." },
  { bg: "from-purple-600 to-indigo-800", small: "We've been together for", big: "365 days", caption: "And I'd do every one again." },
  { bg: "from-emerald-500 to-teal-800", small: "Our top spot", big: "Joe's Pizza", caption: "Visited 14 times. No regrets." },
  { bg: "from-orange-500 to-red-700", small: "Texts sent", big: "48,213", caption: "Mostly memes." },
  { bg: "from-sky-500 to-blue-800", small: "Most likely to steal the blankets", big: "You", caption: "It's not even close." },
  { bg: "from-fuchsia-600 to-pink-800", small: "For next year", big: "More of this", caption: "I love you. Happy anniversary." },
];

export default function Home() {
  const [i, setI] = useState(0);
  const slide = slides[i];

  const next = () => setI((n) => Math.min(n + 1, slides.length - 1));
  const prev = () => setI((n) => Math.max(n - 1, 0));

  return (
    <main className="flex min-h-screen items-center justify-center bg-black">
      <div
        className={`relative flex h-screen w-full max-w-md flex-col items-center justify-center bg-gradient-to-br ${slide.bg} p-8 text-center text-white`}
      >
        {/* progress bars */}
        <div className="absolute left-4 right-4 top-4 flex gap-1">
          {slides.map((_, idx) => (
            <div key={idx} className="h-1 flex-1 rounded bg-white/30">
              <div className={`h-full rounded bg-white ${idx <= i ? "w-full" : "w-0"}`} />
            </div>
          ))}
        </div>

        {/* tap zones */}
        <button aria-label="Previous" onClick={prev} className="absolute left-0 top-0 h-full w-1/3" />
        <button aria-label="Next" onClick={next} className="absolute right-0 top-0 h-full w-2/3" />

        {/* content */}
        <p className="mb-4 text-lg opacity-80">{slide.small}</p>
        <h1 className="mb-6 text-6xl font-extrabold">{slide.big}</h1>
        <p className="text-xl">{slide.caption}</p>
      </div>
    </main>
  );
}