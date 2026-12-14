"use client";

import { useState } from "react";

// Слайдер «до и после». Пока вместо фото — рисованные улыбки-заглушки.
// Когда появятся реальные фото, замените <Smile …/> на <img src="…" />.

const TEETH = [
  { x: 34, w: 40, h: 62 },
  { x: 78, w: 46, h: 74 },
  { x: 128, w: 56, h: 88 },
  { x: 188, w: 56, h: 88 },
  { x: 248, w: 46, h: 74 },
  { x: 298, w: 40, h: 62 },
];

function Smile({ kind, after }) {
  const yellow = ["#e9d9a6", "#e4cf92", "#ecdcae", "#e6d39b", "#e1cb8c", "#e9d7a2"];
  const shift = [6, -8, 4, -6, 9, -5];
  const tilt = [-9, 7, -5, 8, -7, 10];
  const chip = [0, 14, 0, 18, 10, 0];
  return (
    <svg viewBox="0 0 372 240" className="h-full w-full" aria-hidden="true">
      <rect width="372" height="240" fill={after ? "#eaf7f8" : "#f3efe6"} />
      {/* губы */}
      <path d="M14 70 Q186 18 358 70 Q330 210 186 214 Q42 210 14 70z" fill="#c95b67" />
      <path d="M30 78 Q186 44 342 78 Q318 190 186 194 Q54 190 30 78z" fill="#5a1f2a" />
      {/* дёсны */}
      <path d="M30 78 Q186 44 342 78 L342 96 Q186 64 30 96z" fill="#e88a95" />
      {TEETH.map((t, i) => {
        const color = kind === "whitening" && !after ? yellow[i] : "#fbfcfb";
        const dy = kind === "align" && !after ? shift[i] : 0;
        const rot = kind === "align" && !after ? tilt[i] : 0;
        const h = kind === "veneers" && !after ? t.h - chip[i] : t.h;
        const cx = t.x + t.w / 2;
        return (
          <g key={i} transform={`rotate(${rot} ${cx} 90)`}>
            <rect x={t.x} y={70 + dy} width={t.w} height={h} rx={t.w / 3.2} fill={color} stroke="#d8d2c4" strokeWidth="1.5" />
            {after && <rect x={t.x + t.w * 0.22} y={84} width={t.w * 0.16} height={h * 0.45} rx="4" fill="#fff" opacity=".9" />}
          </g>
        );
      })}
      {after && kind !== "align" && (
        <path d="M300 36l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#0b9fa6" opacity=".7" />
      )}
    </svg>
  );
}

export default function BeforeAfter({ labels }) {
  const kinds = ["whitening", "veneers", "align"];
  const [k, setK] = useState(0);
  const [pos, setPos] = useState(50);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex flex-wrap justify-center gap-2" role="tablist">
        {labels.cases.map((name, i) => (
          <button
            key={name}
            role="tab"
            aria-selected={k === i}
            onClick={() => { setK(i); setPos(50); }}
            className={`min-h-11 rounded-full px-5 text-sm font-semibold transition ${k === i ? "bg-accent text-white shadow-md shadow-accent/25" : "bg-white text-ink hover:text-accent"}`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="relative aspect-[372/240] select-none overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-accent/5">
        <div className="absolute inset-0"><Smile kind={kinds[k]} after /></div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Smile kind={kinds[k]} />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">{labels.before}</span>
        <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">{labels.after}</span>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-accent shadow-lg">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`${labels.before} / ${labels.after}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}
