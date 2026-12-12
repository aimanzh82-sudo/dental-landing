import {
  clinic, waLink, services, advantages, faq, promos,
  stats, guarantees, visitSteps, doctors, reviews, showDemoNote,
} from "./site.config";
import BookingForm from "./BookingForm";

function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43zm8.03-17.46A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.4l5.83-1.53a11.3 11.3 0 0 0 5.61 1.43h.01c6.25 0 11.34-5.09 11.35-11.34 0-3.03-1.18-5.88-3.32-8.02z" />
    </svg>
  );
}

function WaButton({ children = "Написать в WhatsApp", className = "", text }) {
  return (
    <a
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-3.5 font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-accent-dark focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent ${className}`}
    >
      <WhatsAppIcon />
      {children}
    </a>
  );
}

const basePath = process.env.BASE_PATH || "";

function DemoNote() {
  if (!showDemoNote) return null;
  return (
    <p className="mx-auto mt-6 w-fit rounded-full border border-dashed border-accent/40 px-4 py-1.5 text-center text-xs text-muted">
      Пример наполнения — замените на реальные данные
    </p>
  );
}

function SectionTitle({ kicker, title, text }) {
  return (
    <div className="reveal mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <p className="mb-3 font-medium text-accent">{kicker}</p>
      <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {text && <p className="mt-4 text-lg text-muted">{text}</p>}
    </div>
  );
}

/* Иллюстрация на первом экране */
function HeroArt() {
  return (
    <svg viewBox="0 0 420 420" className="h-auto w-full max-w-[460px]" aria-hidden="true">
      <defs>
        <linearGradient id="tooth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e4f5f6" />
        </linearGradient>
      </defs>
      <circle cx="210" cy="210" r="200" fill="#eef9f9" />
      <circle cx="210" cy="210" r="150" fill="#dff3f4" />
      <path
        d="M210 118c-22-22-68-28-92-4-26 26-18 74-4 112 10 28 12 54 20 82 6 22 30 26 38 2 8-24 12-58 38-58s30 34 38 58c8 24 32 20 38-2 8-28 10-54 20-82 14-38 22-86-4-112-24-24-70-18-92 4z"
        fill="url(#tooth)"
        stroke="#0b9fa6"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M150 150c6-14 22-22 38-20" fill="none" stroke="#0b9fa6" strokeWidth="6" strokeLinecap="round" opacity=".35" />
      <g fill="#0b9fa6">
        <path d="M318 96l7 18 18 7-18 7-7 18-7-18-18-7 18-7z" />
        <path d="M96 268l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" opacity=".6" />
        <path d="M330 268l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" opacity=".45" />
      </g>
      <g>
        <rect x="246" y="300" width="148" height="56" rx="28" fill="#fff" stroke="#dcebec" />
        <circle cx="274" cy="328" r="14" fill="#0b9fa6" />
        <path d="M267 328l5 5 9-10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="298" y="324" fontFamily="Golos Text, sans-serif" fontSize="13" fill="#10303a" fontWeight="600">Без боли</text>
        <text x="298" y="341" fontFamily="Golos Text, sans-serif" fontSize="11" fill="#557079">и без страха</text>
      </g>
    </svg>
  );
}

const icons = [
  // Без боли — сердце
  <path key="a" d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  // Честные цены — чек
  <g key="b"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6M9 16h3" /></g>,
  // Опытные врачи — звезда
  <path key="c" d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
  // Стерильность — щит
  <g key="d"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></g>,
];

export default function Home() {
  const nav = [
    ["#services", "Услуги"],
    ["#doctors", "Врачи"],
    ["#reviews", "Отзывы"],
    ["#faq", "Вопросы"],
    ["#contacts", "Контакты"],
  ];

  return (
    <>
      {/* Шапка */}
      <header className="sticky top-0 z-50 border-b border-line/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M12 5c-1.3-1.3-4-1.6-5.4-.2-1.5 1.5-1 4.3-.2 6.5.6 1.6.7 3.2 1.2 4.8.3 1.3 1.7 1.5 2.2.1.5-1.4.7-3.4 2.2-3.4s1.7 2 2.2 3.4c.5 1.4 1.9 1.2 2.2-.1.5-1.6.6-3.2 1.2-4.8.8-2.2 1.3-5-.2-6.5C16 3.4 13.3 3.7 12 5z" />
              </svg>
            </span>
            {clinic.name}
          </a>
          <nav className="hidden items-center gap-8 text-[15px] text-muted md:flex">
            {nav.map(([href, label]) => (
              <a key={href} href={href} className="transition hover:text-accent">
                {label}
              </a>
            ))}
          </nav>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написать в WhatsApp"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-white transition hover:bg-accent-dark"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            <span className="hidden sm:inline">Записаться</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* 1. Первый экран */}
        <section className="relative overflow-hidden bg-gradient-to-b from-mint to-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-12 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-12 md:pb-28 md:pt-20">
            <div className="reveal text-center md:text-left">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-sm text-muted">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Стоматология в {clinic.cityIn}
              </p>
              <h1 className="font-display text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.5rem] lg:text-5xl">
                Здоровая улыбка без страха и боли
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted md:mx-0 md:text-xl">
                Бережно лечим, чистим и восстанавливаем зубы для всей семьи. Честно называем цену до начала лечения.
              </p>
              <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start">
                <WaButton className="w-full sm:w-auto" />
                <a href="#services" className="inline-flex min-h-12 items-center px-4 font-medium text-ink/80 transition hover:text-accent">
                  Услуги и цены →
                </a>
              </div>
            </div>
            <div className="reveal flex justify-center" style={{ "--d": "150ms" }}>
              <HeroArt />
            </div>
          </div>
        </section>

        {/* Акции */}
        <section id="promo" className="relative z-10 -mt-8 pb-4 md:-mt-12">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 sm:px-8 md:grid-cols-3">
            {promos.map((p, i) => (
              <a
                key={p.title}
                href={waLink(`Здравствуйте! Хочу воспользоваться акцией «${p.title}».`)}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal group flex items-center gap-5 rounded-3xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5"
                style={{ "--d": `${i * 90}ms` }}
              >
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-accent font-display text-lg font-extrabold text-white">
                  {p.badge}
                </span>
                <span>
                  <span className="block font-display font-bold group-hover:text-accent">{p.title}</span>
                  <span className="mt-1 block text-sm leading-snug text-muted">{p.text}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Цифры */}
        <section className="pt-14 md:pt-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="reveal grid grid-cols-2 gap-y-8 rounded-3xl bg-mist px-6 py-8 md:grid-cols-4 md:py-10">
              {stats.map((st) => (
                <div key={st.label} className="text-center">
                  <p className="font-display text-3xl font-extrabold text-accent md:text-4xl">{st.value}</p>
                  <p className="mt-1 text-sm text-muted">{st.label}</p>
                </div>
              ))}
            </div>
            <DemoNote />
          </div>
        </section>

        {/* 2. Услуги */}
        <section id="services" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle
              kicker="Услуги и цены"
              title="Всё для здоровья ваших зубов"
              text="Цены указаны ориентировочно. Точную стоимость врач назовёт после осмотра."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {services.map((s, i) => (
                <article
                  key={s.title}
                  className="reveal flex flex-col rounded-3xl border border-line bg-white p-7 transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5"
                  style={{ "--d": `${(i % 3) * 90}ms` }}
                >
                  <h3 className="font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{s.text}</p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                    <p className="font-display text-2xl font-extrabold text-accent">{s.price}</p>
                    <a
                      href={waLink(`Здравствуйте! Хочу записаться: ${s.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded-full bg-mint px-4 text-sm font-semibold text-accent-dark transition hover:bg-accent hover:text-white"
                    >
                      Записаться
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Первый визит */}
        <section className="pb-20 md:pb-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle kicker="Первый визит" title="Как всё проходит" />
            <ol className="grid gap-5 md:grid-cols-3">
              {visitSteps.map((st, i) => (
                <li key={st.title} className="reveal relative rounded-3xl border border-line p-7" style={{ "--d": `${i * 90}ms` }}>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent font-display font-bold text-white">{i + 1}</span>
                  <h3 className="mt-5 font-display text-lg font-bold">{st.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Почему мы */}
        <section id="why" className="bg-mist py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle kicker="Почему мы" title="Лечить зубы может быть спокойно" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {advantages.map((a, i) => (
                <div key={a.title} className="reveal rounded-3xl bg-white p-7 text-center sm:text-left" style={{ "--d": `${i * 90}ms` }}>
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mint text-accent sm:mx-0">
                    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {icons[i]}
                    </svg>
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{a.text}</p>
                </div>
              ))}
            </div>
            <div className="reveal mt-6 flex flex-col items-center gap-5 rounded-3xl bg-white p-7 md:flex-row md:justify-between">
              <div className="text-center md:text-left">
                <h3 className="font-display text-lg font-bold">Гарантия, прописанная в договоре</h3>
                <p className="mt-1 text-muted">При условии профилактических осмотров раз в полгода.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                {guarantees.map((g) => (
                  <div key={g.what} className="rounded-2xl bg-mint px-5 py-3 text-center">
                    <p className="font-display text-xl font-extrabold text-accent">{g.term}</p>
                    <p className="text-sm text-muted">{g.what}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Врачи */}
        <section id="doctors" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle kicker="Наши врачи" title="Команда, которой доверяют улыбку" />
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {doctors.map((d, i) => (
                <article key={d.name} className="reveal overflow-hidden rounded-3xl border border-line bg-white" style={{ "--d": `${i * 90}ms` }}>
                  <div className={`relative aspect-[4/5] bg-gradient-to-br ${d.tone}`}>
                    {d.photo ? (
                      <img src={`${basePath}${d.photo}`} alt={`${d.name}, ${d.role}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
                    ) : (
                    <svg viewBox="0 0 100 125" className="absolute inset-x-0 bottom-0 h-[88%] w-full text-white/80" aria-hidden="true">
                      <circle cx="50" cy="42" r="20" fill="currentColor" />
                      <path d="M12 125c0-26 17-44 38-44s38 18 38 44z" fill="currentColor" />
                      <path d="M40 84l10 14 10-14" fill="none" stroke="#0b9fa6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity=".5" />
                    </svg>
                    )}
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="font-display font-bold leading-snug sm:text-lg">{d.name}</h3>
                    <p className="mt-1 text-sm text-muted">{d.role}</p>
                    <p className="mt-3 inline-block rounded-full bg-mint px-3 py-1 text-xs font-semibold text-accent-dark">{d.exp}</p>
                  </div>
                </article>
              ))}
            </div>
            <DemoNote />
          </div>
        </section>

        {/* Отзывы */}
        <section id="reviews" className="bg-mist py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle kicker="Отзывы" title="Что говорят пациенты" />
            <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
              {reviews.map((r, i) => (
                <figure key={r.name} className="reveal flex flex-col rounded-3xl bg-white p-7" style={{ "--d": `${i * 90}ms` }}>
                  <div className="flex gap-1 text-accent" aria-label="5 из 5">
                    {[0, 1, 2, 3, 4].map((k) => (
                      <svg key={k} viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                        <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 leading-relaxed">«{r.text}»</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-mint font-display font-bold text-accent">{r.name[0]}</span>
                    <span>
                      <span className="block font-semibold">{r.name}</span>
                      <span className="block text-sm text-muted">{r.service}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <DemoNote />
          </div>
        </section>

        {/* 4. FAQ */}
        <section id="faq" className="py-20 md:py-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <SectionTitle kicker="Вопросы и ответы" title="Часто спрашивают" />
            <div className="space-y-3">
              {faq.map((f, i) => (
                <details key={f.q} className="reveal group rounded-2xl border border-line bg-white transition open:border-accent/40 open:shadow-lg open:shadow-accent/5" style={{ "--d": `${i * 60}ms` }}>
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-5 font-display text-[17px] font-bold focus-visible:outline-2 focus-visible:outline-accent">
                    {f.q}
                    <span className="faq-icon grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint text-accent transition-transform duration-300">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <p className="px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Контакты */}
        <section id="contacts" className="pb-20 md:pb-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="reveal overflow-hidden rounded-[2rem] bg-mint px-6 py-12 sm:px-12 md:py-16">
              <div className="grid gap-12 md:grid-cols-2 md:items-center">
                <div className="text-center md:text-left">
                  <p className="mb-3 font-medium text-accent">Запись и контакты</p>
                  <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                    Запишитесь на приём — ответим за 15 минут
                  </h2>
                  <p className="mt-4 text-lg text-muted">
                    Напишите в WhatsApp, и администратор подберёт удобное время.
                  </p>
                  <WaButton className="mt-8 w-full sm:w-auto">{clinic.phoneDisplay}</WaButton>
                  <div className="mt-8 rounded-3xl bg-white p-6 text-left sm:p-7">
                    <p className="mb-4 font-display text-lg font-bold">Или оставьте заявку</p>
                    <BookingForm />
                  </div>
                </div>
                <div className="space-y-4 md:self-start">
                  <div className="rounded-3xl bg-white p-6 sm:p-7">
                    <p className="text-sm text-muted">Адрес</p>
                    <p className="mt-1 font-display text-lg font-bold">{clinic.address}</p>
                    <p className="mt-1 text-muted">{clinic.addressNote}</p>
                    <a
                      href={clinic.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-accent-dark transition hover:border-accent"
                    >
                      Открыть на карте 2GIS →
                    </a>
                  </div>
                  <div className="rounded-3xl bg-white p-6 sm:p-7">
                    <p className="text-sm text-muted">Часы работы</p>
                    <ul className="mt-2 divide-y divide-line">
                      {clinic.hours.map((h) => (
                        <li key={h.days} className="flex justify-between gap-4 py-2.5">
                          <span>{h.days}</span>
                          <span className="font-semibold">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Футер */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
          <div>
            <p className="font-display text-lg font-extrabold">{clinic.name}</p>
            <p className="mt-1 text-sm text-muted">Стоматологическая клиника · {clinic.address}</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
            {nav.map(([href, label]) => (
              <a key={href} href={href} className="transition hover:text-accent">
                {label}
              </a>
            ))}
          </nav>
          <p className="text-sm text-muted">© {new Date().getFullYear()} {clinic.name}</p>
        </div>
        <p className="px-5 pb-24 text-center text-xs text-muted/80 md:pb-8">
          Имеются противопоказания. Необходима консультация специалиста.
        </p>
      </footer>

      {/* Нижняя панель на телефоне */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a
          href={`tel:${clinic.phoneTel}`}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line font-semibold text-ink"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
          </svg>
          Позвонить
        </a>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent font-semibold text-white"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
      </div>
    </>
  );
}
