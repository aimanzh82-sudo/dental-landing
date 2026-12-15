"use client";

import { useState } from "react";
import { getContent } from "./i18n";

// Квиз из 4 вопросов. Ответы собираются в сообщение и уходят в WhatsApp.
// Вопросы и варианты — quiz в site.config.js (и site.config.kz.js).
export default function Quiz({ lang = "ru" }) {
  const { quiz, waLink, t } = getContent(lang);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [name, setName] = useState("");
  const done = step >= quiz.length;

  function choose(a) {
    const next = [...answers];
    next[step] = a;
    setAnswers(next);
    setStep(step + 1);
  }

  function send(e) {
    e.preventDefault();
    const lines = [t.quizMsg, ...quiz.map((x, i) => `• ${x.q} — ${answers[i]}`), name && `${t.form.msg[1]}: ${name}`].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  }

  const progress = Math.round((Math.min(step, quiz.length) / quiz.length) * 100);

  return (
    <div className="rounded-[2rem] border border-line bg-white p-6 shadow-xl shadow-accent/5 sm:p-10">
      {/* Прогресс */}
      <div className="mb-6 flex items-center gap-4">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-mint">
          <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        <span className="shrink-0 text-sm font-semibold text-muted">
          {done ? "✓" : `${t.quizStep} ${step + 1} ${t.quizOf} ${quiz.length}`}
        </span>
      </div>

      {!done ? (
        <div key={step} className="quiz-step">
          <h3 className="font-display text-2xl font-bold">{quiz[step].q}</h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {quiz[step].a.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => choose(a)}
                className={`min-h-14 rounded-2xl border px-5 py-3 text-left font-medium transition hover:-translate-y-0.5 hover:border-accent hover:bg-mint ${answers[step] === a ? "border-accent bg-mint" : "border-line"}`}
              >
                {a}
              </button>
            ))}
          </div>
          {step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)} className="mt-6 min-h-11 text-sm font-semibold text-muted hover:text-accent">
              {t.quizBack}
            </button>
          )}
        </div>
      ) : (
        <form onSubmit={send} className="quiz-step">
          <h3 className="font-display text-2xl font-bold">{t.quizDoneTitle}</h3>
          <ul className="mt-4 space-y-1.5 text-sm text-muted">
            {quiz.map((x, i) => (
              <li key={x.q}>
                {x.q} — <span className="font-semibold text-ink">{answers[i]}</span>
              </li>
            ))}
          </ul>
          <label className="mt-6 block text-sm text-muted">
            {t.quizName}
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.form.namePh}
              autoComplete="name"
              className="mt-1.5 block w-full rounded-2xl border border-line px-4 py-3.5 text-base text-ink outline-none focus:border-accent focus:ring-3 focus:ring-accent/15"
            />
          </label>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" className="btn-shine inline-flex min-h-13 items-center justify-center rounded-full bg-accent px-7 py-4 font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent-dark">
              {t.quizSend}
            </button>
            <button type="button" onClick={() => { setStep(0); setAnswers([]); }} className="min-h-11 text-sm font-semibold text-muted hover:text-accent">
              {t.quizRestart}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
