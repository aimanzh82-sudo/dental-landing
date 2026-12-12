"use client";

import { useState } from "react";
import { services, waLink } from "./site.config";

// Форма записи: без сервера, собирает данные и открывает WhatsApp с готовым сообщением.
export default function BookingForm() {
  const [name, setName] = useState("");
  const [service, setService] = useState(services[0].title);
  const [time, setTime] = useState("");

  function submit(e) {
    e.preventDefault();
    const lines = [
      "Здравствуйте! Хочу записаться на приём.",
      name && `Имя: ${name}`,
      `Услуга: ${service}`,
      time && `Удобное время: ${time}`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  }

  const field =
    "mt-1.5 block w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-base text-ink outline-none transition focus:border-accent focus:ring-3 focus:ring-accent/15";

  return (
    <form onSubmit={submit} className="grid gap-4">
      <label className="text-sm text-muted">
        Ваше имя
        <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Например, Айгерим" autoComplete="name" />
      </label>
      <label className="text-sm text-muted">
        Услуга
        <select className={field} value={service} onChange={(e) => setService(e.target.value)}>
          {services.map((s) => (
            <option key={s.title}>{s.title}</option>
          ))}
          <option>Другое / не знаю</option>
        </select>
      </label>
      <label className="text-sm text-muted">
        Когда удобно прийти
        <input className={field} value={time} onChange={(e) => setTime(e.target.value)} placeholder="Например, в субботу утром" />
      </label>
      <button
        type="submit"
        className="mt-2 inline-flex min-h-13 items-center justify-center rounded-full bg-accent px-7 py-4 font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-accent-dark focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent"
      >
        Отправить в WhatsApp
      </button>
      <p className="text-center text-xs text-muted">Откроется WhatsApp с готовым сообщением — останется нажать «Отправить».</p>
    </form>
  );
}
