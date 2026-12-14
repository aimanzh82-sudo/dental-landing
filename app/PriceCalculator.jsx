"use client";

import { useMemo, useState } from "react";
import { getContent } from "./i18n";

// Калькулятор: посетитель отмечает услуги и количество, сайт считает сумму.
// Цены берутся из priceList в site.config.js. «от 18 000 ₸» считается как 18 000.

const toNumber = (price) => Number(price.replace(/[^\d]/g, "")) || 0;
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₸";

export default function PriceCalculator({ lang = "ru" }) {
  const { priceList, waLink, t } = getContent(lang);
  const c = t.calc;
  const total$ = (n, from) => (from ? `${c.from}${fmt(n)}${c.fromAfter || ""}` : fmt(n));
  const [qty, setQty] = useState({}); // { "название услуги": количество }
  const [open, setOpen] = useState(0); // раскрытый раздел

  const chosen = useMemo(
    () =>
      priceList.flatMap((c) =>
        c.items
          .filter(([name]) => qty[name] > 0)
          .map(([name, price]) => ({ name, price, n: qty[name], from: /от|бастап/.test(price), sum: toNumber(price) * qty[name] }))
      ),
    [qty, priceList]
  );
  const total = chosen.reduce((a, x) => a + x.sum, 0);
  const hasFrom = chosen.some((x) => x.from);

  const set = (name, n) => setQty((q) => ({ ...q, [name]: Math.max(0, Math.min(32, n)) }));

  function send() {
    const lines = [
      c.msg[0],
      ...chosen.map((x) => `• ${x.name}${x.n > 1 ? ` × ${x.n}` : ""} — ${fmt(x.sum)}`),
      `${c.msg[1]}: ${total$(total, hasFrom)}`,
      c.msg[2],
    ];
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  }

  const stepBtn =
    "grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-lg font-bold text-accent-dark transition hover:border-accent disabled:opacity-40";

  return (
    <div className="reveal grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-3">
        {priceList.map((c, ci) => {
          const count = c.items.filter(([n]) => qty[n] > 0).length;
          return (
            <div key={c.category} className="overflow-hidden rounded-3xl border border-line bg-white">
              <button
                type="button"
                onClick={() => setOpen(open === ci ? -1 : ci)}
                aria-expanded={open === ci}
                className="flex min-h-14 w-full items-center justify-between gap-3 px-5 py-4 text-left font-display font-bold sm:px-6"
              >
                <span>
                  {c.category}
                  {count > 0 && <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs text-white">{count}</span>}
                </span>
                <span className={`text-accent transition-transform ${open === ci ? "rotate-45" : ""}`}>＋</span>
              </button>
              {open === ci && (
                <ul className="divide-y divide-line border-t border-line">
                  {c.items.map(([name, price]) => {
                    const n = qty[name] || 0;
                    return (
                      <li key={name} className={`flex flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-6 ${n ? "bg-mint/60" : ""}`}>
                        <label className="flex min-h-10 flex-1 cursor-pointer items-center gap-3">
                          <input
                            type="checkbox"
                            checked={n > 0}
                            onChange={(e) => set(name, e.target.checked ? 1 : 0)}
                            className="h-5 w-5 shrink-0 accent-[#0b9fa6]"
                          />
                          <span>
                            <span className="block">{name}</span>
                            <span className="text-sm text-muted">{price}</span>
                          </span>
                        </label>
                        {n > 0 && (
                          <div className="flex items-center gap-2">
                            <button type="button" className={stepBtn} onClick={() => set(name, n - 1)} aria-label={c.less}>−</button>
                            <span className="w-6 text-center font-semibold">{n}</span>
                            <button type="button" className={stepBtn} onClick={() => set(name, n + 1)} aria-label={c.more}>+</button>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {/* Итог */}
      <aside className="h-fit rounded-3xl bg-white p-6 shadow-xl shadow-accent/5 lg:sticky lg:top-[152px]">
        <p className="text-sm text-muted">{c.total}</p>
        <p className="mt-1 font-display text-4xl font-extrabold text-accent">
          {hasFrom && c.from && <span className="text-2xl">{c.from}</span>}
          {fmt(total)}
          {hasFrom && c.fromAfter && <span className="text-2xl">{c.fromAfter}</span>}
        </p>
        {chosen.length === 0 ? (
          <p className="mt-4 text-sm text-muted">{c.empty}</p>
        ) : (
          <ul className="mt-4 space-y-2 text-sm">
            {chosen.map((x) => (
              <li key={x.name} className="flex justify-between gap-3">
                <span className="text-muted">{x.name}{x.n > 1 ? ` × ${x.n}` : ""}</span>
                <span className="shrink-0 font-semibold">{fmt(x.sum)}</span>
              </li>
            ))}
          </ul>
        )}
        <button
          type="button"
          onClick={send}
          disabled={!chosen.length}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent px-6 font-semibold text-white transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          {c.send}
        </button>
        {chosen.length > 0 && (
          <button type="button" onClick={() => setQty({})} className="mt-3 w-full text-sm text-muted underline-offset-4 hover:underline">
            {c.reset}
          </button>
        )}
        <p className="mt-4 text-xs text-muted">{c.note}</p>
      </aside>
    </div>
  );
}
