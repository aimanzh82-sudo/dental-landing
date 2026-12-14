import { mapCoords } from "./site.config";
import { getContent } from "./i18n";
import { WaButton, DemoNote, SectionTitle, DoctorCard, basePath } from "./components";
import BeforeAfter from "./BeforeAfter";

// Главная страница. Одна и та же для русской ("/") и казахской ("/kz/") версии —
// меняется только язык lang. Тексты — в site.config.js, site.config.kz.js и i18n.js.

/* Иллюстрация на первом экране */
function HeroArt({ badge }) {
  return (
    <svg viewBox="0 0 420 420" className="float h-auto w-full max-w-[460px]" aria-hidden="true">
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
        <text x="298" y="324" fontFamily="Golos Text, sans-serif" fontSize="13" fill="#10303a" fontWeight="600">{badge[0]}</text>
        <text x="298" y="341" fontFamily="Golos Text, sans-serif" fontSize="11" fill="#557079">{badge[1]}</text>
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


const { lat, lon } = mapCoords;
const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${lon - 0.008}%2C${lat - 0.004}%2C${lon + 0.008}%2C${lat + 0.004}&layer=mapnik&marker=${lat}%2C${lon}`;

export default function HomePage({ lang = "ru" }) {
  const { clinic, waLink, services, advantages, faq, promos, stats, guarantees, visitSteps, doctors, reviews, t } = getContent(lang);
  return (
      <main id="top">
        {/* 1. Первый экран */}
        <section className="relative overflow-hidden bg-gradient-to-b from-mint to-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-12 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-12 md:pb-28 md:pt-20">
            <div className="reveal text-center md:text-left">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-sm text-muted">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {lang === "kz" ? `${clinic.cityIn} ${t.clinicKind}` : `${t.clinicKind} ${clinic.cityIn}`}
              </p>
              <h1 className="font-display text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.5rem] lg:text-5xl">
                {t.heroTitle}
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted md:mx-0 md:text-xl">
                {t.heroText}
              </p>
              <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start">
                <WaButton lang={lang} className="w-full sm:w-auto" />
                <a href="#services" className="inline-flex min-h-12 items-center px-4 font-medium text-ink/80 transition hover:text-accent">
                  {t.heroLink}
                </a>
              </div>
            </div>
            <div className="reveal flex justify-center" style={{ "--d": "150ms" }}>
              <HeroArt badge={t.heroBadge} />
            </div>
          </div>
        </section>

        {/* Акции */}
        <section id="promo" className="relative z-10 -mt-8 pb-4 md:-mt-12">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 sm:px-8 md:grid-cols-3">
            {promos.map((p, i) => (
              <a
                key={p.title}
                href={waLink(t.promoMsg(p.title))}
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
                  <p className="count font-display text-3xl font-extrabold text-accent md:text-4xl">{st.value}</p>
                  <p className="mt-1 text-sm text-muted">{st.label}</p>
                </div>
              ))}
            </div>
            <DemoNote lang={lang} />
          </div>
        </section>

        {/* 2. Услуги */}
        <section id="services" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle
              kicker={t.servicesKicker}
              title={t.servicesTitle}
              text={t.servicesText}
            />
            {/* Краткая витрина: основные направления с ценой «от». Полный список — на странице /prices/ */}
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {services.map((s, i) => (
                <a
                  key={s.title}
                  href={`${basePath}${t.pricesPath}`}
                  className="reveal group flex flex-col justify-between gap-4 rounded-3xl border border-line bg-white p-4 transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5 sm:p-7"
                  style={{ "--d": `${(i % 3) * 90}ms` }}
                >
                  <h3 className="hyphens-auto font-display text-[15px] font-bold leading-snug [overflow-wrap:anywhere] group-hover:text-accent sm:text-xl">{s.title}</h3>
                  <p className="font-display text-xl font-extrabold text-accent sm:text-2xl">{s.price}</p>
                </a>
              ))}
            </div>
            <div className="reveal mt-10 text-center">
              <a
                href={`${basePath}${t.pricesPath}`}
                className="btn-shine inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-accent-dark sm:w-auto"
              >
                {t.fullPrice}
              </a>
            </div>
          </div>
        </section>

        {/* Первый визит */}
        <section className="pb-20 md:pb-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle kicker={t.stepsKicker} title={t.stepsTitle} />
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
            <SectionTitle kicker={t.whyKicker} title={t.whyTitle} />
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
                <h3 className="font-display text-lg font-bold">{t.guaranteeTitle}</h3>
                <p className="mt-1 text-muted">{t.guaranteeText}</p>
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

        {/* До и после */}
        <section id="before-after" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle kicker={t.baKicker} title={t.baTitle} text={t.baText} />
            <div className="reveal">
              <BeforeAfter labels={{ cases: t.baCases, before: t.baBefore, after: t.baAfter }} />
            </div>
            <DemoNote lang={lang} />
          </div>
        </section>

        {/* Врачи */}
        <section id="doctors" className="bg-mist py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle kicker={t.doctorsKicker} title={t.doctorsTitle} />
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {doctors.map((d, i) => (
                <DoctorCard key={d.name} d={d} i={i} />
              ))}
            </div>
            <div className="reveal mt-10 text-center">
              <a href={`${basePath}${t.doctorsPath}`} className="inline-flex min-h-12 items-center rounded-full border border-line px-6 font-semibold text-accent-dark transition hover:border-accent">
                {t.doctorsMore}
              </a>
            </div>
            <DemoNote lang={lang} />
          </div>
        </section>

        {/* Отзывы */}
        <section id="reviews" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle kicker={t.reviewsKicker} title={t.reviewsTitle} />
            <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
              {reviews.map((r, i) => (
                <figure key={r.name} className="reveal flex flex-col rounded-3xl border border-line bg-white p-7" style={{ "--d": `${i * 90}ms` }}>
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
            <DemoNote lang={lang} />
          </div>
        </section>

        {/* 4. FAQ */}
        <section id="faq" className="bg-mist py-20 md:py-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <SectionTitle kicker={t.faqKicker} title={t.faqTitle} />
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

        {/* Призыв к онлайн-записи. Сама форма — на отдельной странице /booking/ (BookingPage.jsx) */}
        <section id="booking" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="reveal relative overflow-hidden rounded-[2rem] bg-accent px-6 py-12 text-center text-white sm:px-12 md:flex md:items-center md:justify-between md:text-left">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
              <div className="pointer-events-none absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-white/10" />
              <div className="relative">
                <p className="font-medium text-white/80">{t.bookingKicker}</p>
                <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{t.bookingCtaTitle}</h2>
                <p className="mt-3 max-w-xl text-white/85">{t.bookingCtaText}</p>
              </div>
              <a
                href={`${basePath}${t.bookingPath}`}
                className="btn-shine relative mt-8 inline-flex min-h-13 w-full shrink-0 items-center justify-center rounded-full bg-white px-8 py-4 font-semibold text-accent-dark shadow-lg transition hover:-translate-y-0.5 sm:w-auto md:mt-0"
              >
                {t.bookingCta}
              </a>
            </div>
          </div>
        </section>

        {/* 5. Контакты */}
        <section id="contacts" className="pb-20 md:pb-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="reveal overflow-hidden rounded-[2rem] bg-mint">
              <div className="grid md:grid-cols-[1fr_1.2fr]">
                <div className="space-y-4 p-6 sm:p-10">
                  <p className="font-medium text-accent">{t.contactsKicker}</p>
                  <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{t.contactsTitle}</h2>
                  <div className="rounded-3xl bg-white p-6">
                    <p className="text-sm text-muted">{t.address}</p>
                    <p className="mt-1 font-display text-lg font-bold">{clinic.address}</p>
                    <p className="mt-1 text-muted">{clinic.addressNote}</p>
                    <a
                      href={clinic.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-accent-dark transition hover:border-accent"
                    >
                      {t.openMap}
                    </a>
                  </div>
                  <div className="rounded-3xl bg-white p-6">
                    <p className="text-sm text-muted">{t.hours}</p>
                    <ul className="mt-2 divide-y divide-line">
                      {clinic.hours.map((h) => (
                        <li key={h.days} className="flex justify-between gap-4 py-2.5">
                          <span>{h.days}</span>
                          <span className="font-semibold">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <WaButton lang={lang} className="w-full">{clinic.phoneDisplay}</WaButton>
                </div>
                {/* Карта (OpenStreetMap). Координаты — mapCoords в site.config.js */}
                <iframe
                  title={t.contactsTitle}
                  src={mapSrc}
                  loading="lazy"
                  className="h-80 w-full border-0 md:h-full md:min-h-[520px]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
  );
}
