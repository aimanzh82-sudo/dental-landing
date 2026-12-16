import { mapCoords } from "./site.config";
import { getContent } from "./i18n";
import { WaButton, DemoNote, SectionTitle, DoctorCard, basePath } from "./components";
import BeforeAfter from "./BeforeAfter";
import Quiz from "./Quiz";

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


// Иконки для плиток «Что вас беспокоит?»
const concernPaths = {
  pain: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  gap: <g><path d="M7 4c-2 0-3 2-2.5 5 .4 2.5 1 6 1.6 9 .3 1.5 1.6 1.5 1.9 0L9 13" /><path d="M17 4c2 0 3 2 2.5 5-.4 2.5-1 6-1.6 9-.3 1.5-1.6 1.5-1.9 0L15 13" /><path d="M12 8v6M9 11h6" /></g>,
  remove: <g><path d="M12 4c-2-2-6-2-7 1s0 6 1 9c.5 2 1 5 2 6s2-1 2-3 1-3 2-3 2 1 2 3 1 4 2 3 1.5-4 2-6c1-3 2-6 1-9s-5-3-7-1z" /><path d="M3 3l18 18" /></g>,
  spark: <g><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></g>,
  wave: <path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0" />,
  kid: <g><circle cx="12" cy="12" r="9" /><path d="M8.5 14.5c1.8 2 5.2 2 7 0" /><path d="M9 9.5h.01M15 9.5h.01" /></g>,
};
function ConcernIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {concernPaths[name]}
    </svg>
  );
}

const { lat, lon } = mapCoords;
const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${lon - 0.008}%2C${lat - 0.004}%2C${lon + 0.008}%2C${lat + 0.004}&layer=mapnik&marker=${lat}%2C${lon}`;

export default function HomePage({ lang = "ru" }) {
  const { clinic, waLink, services, advantages, faq, promos, promoUntil, payments, ratings, brands, concerns, comparison, stats, guarantees, visitSteps, doctors, reviews, t } = getContent(lang);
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
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted md:mx-0 md:text-xl">
                {t.heroText}
              </p>
              {/* Снимаем главные страхи пациента */}
              <ul className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
                {t.heroFears.map((f) => (
                  <li key={f} className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold shadow-sm ring-1 ring-line">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
              {/* Цена «от» сразу на первом экране */}
              <p className="mt-6 text-muted">
                {t.heroPrice[0]} <span className="font-display text-2xl font-extrabold text-accent">{t.heroPrice[1]}</span>
              </p>
              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
                <WaButton lang={lang} className="w-full sm:w-auto" />
                <a href={`${basePath}${t.pricesPath}`} className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-accent/30 bg-white px-6 font-semibold text-accent-dark transition hover:border-accent sm:w-auto">
                  {t.heroLink}
                </a>
              </div>
            </div>
            <div className="reveal flex justify-center" style={{ "--d": "150ms" }}>
              <HeroArt badge={t.heroBadge} />
            </div>
          </div>
        </section>

        {/* Акции: старая цена зачёркнута, рядом платёж в рассрочку */}
        <section id="promo" className="relative z-10 -mt-8 md:-mt-12">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-4 md:grid-cols-3">
              {promos.map((p, i) => (
                <a
                  key={p.title}
                  href={waLink(t.promoMsg(p.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal group relative flex flex-col rounded-3xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5"
                  style={{ "--d": `${i * 90}ms` }}
                >
                  <span className="absolute right-5 top-5 rounded-full bg-accent px-3 py-1 text-sm font-bold text-white">{p.badge}</span>
                  <span className="pr-20 font-display text-lg font-bold group-hover:text-accent">{p.title}</span>
                  <span className="mt-1.5 text-sm leading-snug text-muted">{p.text}</span>
                  <span className="mt-auto flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-5">
                    <span className="font-display text-2xl font-extrabold text-accent">{p.price}</span>
                    <s className="text-muted">{p.old}</s>
                  </span>
                  {p.monthly && (
                    <span className="mt-2 w-fit rounded-full bg-mint px-3 py-1 text-sm font-semibold text-accent-dark">
                      {t.promoMonthly} {p.monthly}
                    </span>
                  )}
                </a>
              ))}
            </div>
            <div className="reveal mt-4 flex flex-col gap-3 rounded-3xl bg-mist px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted">
                {t.promoUntil} <span className="whitespace-nowrap font-semibold text-ink">{promoUntil}</span>
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted">{t.payTitle}:</span>
                {payments.map((x) => (
                  <span key={x} className="rounded-full bg-white px-3 py-1 text-xs font-semibold ring-1 ring-line">{x}</span>
                ))}
              </div>
            </div>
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
            {/* Рейтинги на площадках */}
            <div className="reveal mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <span className="text-sm text-muted">{t.ratingsTitle}:</span>
              {ratings.map((r) => (
                <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 rounded-full bg-white px-4 py-2 ring-1 ring-line transition hover:ring-accent">
                  <span className="font-display font-extrabold">{r.name}</span>
                  <span className="flex items-center gap-1 font-display text-lg font-extrabold text-accent">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>
                    {r.score}
                  </span>
                  <span className="text-sm text-muted">{r.count}</span>
                </a>
              ))}
            </div>
            <DemoNote lang={lang} />
          </div>
        </section>

        {/* Что вас беспокоит? — плитки по симптомам, ведут в нужный раздел прайса */}
        <section id="concerns" className="pt-20 md:pt-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle kicker={t.concernsKicker} title={t.concernsTitle} text={t.concernsText} />
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {concerns.map((c, i) => (
                <a
                  key={c.title}
                  href={`${basePath}${t.pricesPath}#cat-${c.cat}`}
                  className="reveal group flex flex-col items-start gap-3 rounded-3xl border border-line bg-white p-4 transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5 sm:flex-row sm:items-center sm:gap-4 sm:p-6"
                  style={{ "--d": `${(i % 3) * 90}ms` }}
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mint text-accent transition group-hover:bg-accent group-hover:text-white sm:h-14 sm:w-14">
                    <ConcernIcon name={c.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display font-bold leading-snug sm:text-lg">{c.title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted">{c.text}</span>
                  </span>
                </a>
              ))}
            </div>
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

        {/* Квиз */}
        <section id="quiz" className="bg-mist py-20 md:py-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <SectionTitle kicker={t.quizKicker} title={t.quizTitle} text={t.quizText} />
            <div className="reveal">
              <Quiz lang={lang} />
            </div>
          </div>
        </section>

        {/* Первый визит */}
        <section className="py-20 md:py-28">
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

        {/* Обычная клиника против нас + бренды оборудования */}
        <section id="compare" className="py-20 md:py-28">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <SectionTitle kicker={t.compareKicker} title={t.compareTitle} />
            <div className="reveal overflow-hidden rounded-[2rem] border border-line">
              <div className="grid grid-cols-2 bg-mist text-sm font-bold sm:text-base">
                <div className="px-4 py-4 text-muted sm:px-7">{t.compareThem}</div>
                <div className="bg-accent px-4 py-4 text-white sm:px-7">{clinic.name}</div>
              </div>
              {comparison.map(([them, us]) => (
                <div key={us} className="grid grid-cols-2 border-t border-line text-sm sm:text-base">
                  <div className="flex gap-2 px-4 py-4 text-muted sm:gap-3 sm:px-7">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-muted/60" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                    {them}
                  </div>
                  <div className="flex gap-2 bg-mint/50 px-4 py-4 font-medium sm:gap-3 sm:px-7">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
                    {us}
                  </div>
                </div>
              ))}
            </div>

            <p className="reveal mt-14 text-center text-sm font-medium text-muted">{t.brandsTitle}</p>
            <div className="reveal mt-5 flex flex-wrap justify-center gap-3">
              {brands.map((b) => (
                <div key={b.name} className="rounded-2xl border border-line bg-white px-5 py-3 text-center">
                  <p className="font-display text-lg font-extrabold tracking-tight">{b.name}</p>
                  <p className="text-xs text-muted">{b.what}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* До и после */}
        <section id="before-after" className="bg-mist py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionTitle kicker={t.baKicker} title={t.baTitle} text={t.baText} />
            <div className="reveal">
              <BeforeAfter labels={{ cases: t.baCases, before: t.baBefore, after: t.baAfter }} />
            </div>
            <DemoNote lang={lang} />
          </div>
        </section>

        {/* Врачи */}
        <section id="doctors" className="py-20 md:py-28">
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
        <section id="reviews" className="bg-mist py-20 md:py-28">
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
        <section id="faq" className="py-20 md:py-28">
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
