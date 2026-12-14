"use client";

import { useEffect, useState } from "react";
import { bookingSlots } from "./site.config";
import { getContent } from "./i18n";

// Онлайн-запись: врач, услуга, дата и время.
// Сервера нет (сайт статический), поэтому заявка уходит готовым сообщением в WhatsApp.

const pad = (n) => String(n).padStart(2, "0");
const toInputDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export default function BookingForm({ lang = "ru" }) {
  const { services, doctors, waLink, t } = getContent(lang);
  const f = t.form;
  // Ближайшие 7 рабочих дней (воскресенье — выходной).
  // Считаем в браузере, чтобы даты были актуальными, а не на момент сборки сайта.
  const [days, setDays] = useState([]);
  useEffect(() => {
    const out = [];
    const d = new Date();
    while (out.length < 7) {
      if (d.getDay() !== 0) out.push(new Date(d));
      d.setDate(d.getDate() + 1);
    }
    setDays(out);
    setDay(toInputDate(out[0]));
  }, []);

  const [name, setName] = useState("");
  const [doctor, setDoctor] = useState(f.anyDoctor);
  const [service, setService] = useState(services[0].title);
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");

  const isSaturday = day ? new Date(day + "T00:00").getDay() === 6 : false;
  const slots = isSaturday ? bookingSlots.saturday : bookingSlots.weekdays;

  function submit(e) {
    e.preventDefault();
    const [y, m, d] = (day || toInputDate(new Date())).split("-");
    const [hello, lName, lDoctor, lService, lDate] = f.msg;
    const lines = [
      hello,
      name && `${lName}: ${name}`,
      `${lDoctor}: ${doctor}`,
      `${lService}: ${service}`,
      `${lDate}: ${d}.${m}.${y}${time ? `, ${time}` : ""}`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  }

  const field =
    "mt-1.5 block w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-base text-ink outline-none transition focus:border-accent focus:ring-3 focus:ring-accent/15";
  const chip = (active) =>
    `min-h-11 rounded-2xl border px-3 py-2 text-sm font-medium transition ${
      active ? "border-accent bg-accent text-white shadow-md shadow-accent/20" : "border-line bg-white text-ink hover:border-accent/50"
    }`;

  return (
    <form onSubmit={submit} className="grid gap-5">
      <label className="text-sm text-muted">
        {f.name}
        <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder={f.namePh} autoComplete="name" />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm text-muted">
          {f.doctor}
          <select className={field} value={doctor} onChange={(e) => setDoctor(e.target.value)}>
            <option>{f.anyDoctor}</option>
            {doctors.map((d) => (
              <option key={d.name} value={d.name}>{`${d.name} — ${d.role}`}</option>
            ))}
          </select>
        </label>
        <label className="text-sm text-muted">
          {f.service}
          <select className={field} value={service} onChange={(e) => setService(e.target.value)}>
            {services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
            <option>{f.other}</option>
          </select>
        </label>
      </div>

      <fieldset className="min-w-0">
        <legend className="text-sm text-muted">{f.date}</legend>
        <div className="mt-1.5 flex min-h-16 gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {days.map((d) => {
            const v = toInputDate(d);
            return (
              <button type="button" key={v} onClick={() => { setDay(v); setTime(""); }} className={`${chip(day === v)} flex w-16 shrink-0 flex-col items-center`}>
                <span className={`text-xs ${day === v ? "text-white/80" : "text-muted"}`}>{f.weekdays[d.getDay()]}</span>
                <span className="font-display text-lg font-bold">{d.getDate()}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="min-w-0">
        <legend className="text-sm text-muted">{f.time}</legend>
        <div className="mt-1.5 grid grid-cols-4 gap-2">
          {slots.map((t) => (
            <button type="button" key={t} onClick={() => setTime(t)} className={chip(time === t)}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        className="mt-1 inline-flex min-h-13 items-center justify-center rounded-full bg-accent px-7 py-4 font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-accent-dark focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent"
      >
        {f.submit}
      </button>
      <p className="text-center text-xs text-muted">{f.hint}</p>
    </form>
  );
}
