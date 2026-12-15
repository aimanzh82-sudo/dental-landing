import { showDemoNote } from "./site.config";
import { getContent, ui } from "./i18n";

// Общие части сайта: шапка, футер, кнопки, карточка врача.
// lang = "ru" или "kz" — язык, на котором показывать надписи.

// Префикс адресов для GitHub Pages ("/dental-landing"). На Vercel — пусто.
export const basePath = process.env.BASE_PATH || "";

export function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43zm8.03-17.46A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.4l5.83-1.53a11.3 11.3 0 0 0 5.61 1.43h.01c6.25 0 11.34-5.09 11.35-11.34 0-3.03-1.18-5.88-3.32-8.02z" />
    </svg>
  );
}

export function WaButton({ children, className = "", text, lang = "ru" }) {
  const { waLink, t } = getContent(lang);
  return (
    <a
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-shine inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-3.5 font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-accent-dark focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent ${className}`}
    >
      <WhatsAppIcon />
      {children ?? t.writeWa}
    </a>
  );
}

export function DemoNote({ lang = "ru" }) {
  if (!showDemoNote) return null;
  return (
    <p className="mx-auto mt-6 w-fit rounded-full border border-dashed border-accent/40 px-4 py-1.5 text-center text-xs text-muted">
      {ui[lang].demo}
    </p>
  );
}

export function SectionTitle({ kicker, title, text }) {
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

// Переключатель языка RU / KZ
// path — та же страница на другом языке, например "prices/"
export function LangSwitch({ lang = "ru", path = "" }) {
  return (
    <div className="flex rounded-full border border-line p-0.5 text-xs font-semibold">
      {["ru", "kz"].map((l) => (
        <a
          key={l}
          href={`${basePath}${ui[l].home}${path}`}
          hrefLang={l === "kz" ? "kk" : "ru"}
          aria-current={l === lang ? "true" : undefined}
          className={`grid h-9 min-w-10 place-items-center rounded-full px-2 transition ${l === lang ? "bg-mint text-accent-dark" : "text-muted hover:text-accent"}`}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

export function Header({ lang = "ru", path = "" }) {
  const { clinic, waLink, t } = getContent(lang);
  return (
    <header id="site-header" className="sticky top-0 z-50 border-b border-line/70 bg-white/85 backdrop-blur-md transition-shadow">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href={`${basePath}${t.home}`} className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M12 5c-1.3-1.3-4-1.6-5.4-.2-1.5 1.5-1 4.3-.2 6.5.6 1.6.7 3.2 1.2 4.8.3 1.3 1.7 1.5 2.2.1.5-1.4.7-3.4 2.2-3.4s1.7 2 2.2 3.4c.5 1.4 1.9 1.2 2.2-.1.5-1.6.6-3.2 1.2-4.8.8-2.2 1.3-5-.2-6.5C16 3.4 13.3 3.7 12 5z" />
            </svg>
          </span>
          {clinic.name}
        </a>
        <nav className="hidden items-center gap-7 text-[15px] text-muted lg:flex">
          {t.nav.map(([href, label]) => (
            <a key={href} href={`${basePath}${href}`} className="link-underline transition hover:text-accent">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} path={path} />
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.writeWa}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-white transition hover:bg-accent-dark"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            <span className="hidden sm:inline">{t.book}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export function Footer({ lang = "ru" }) {
  const { clinic, t } = getContent(lang);
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display text-lg font-extrabold">{clinic.name}</p>
          <p className="mt-1 text-sm text-muted">{t.footerKind} · {clinic.address}</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
          {t.nav.map(([href, label]) => (
            <a key={href} href={`${basePath}${href}`} className="transition hover:text-accent">
              {label}
            </a>
          ))}
        </nav>
        <p className="text-sm text-muted">© {new Date().getFullYear()} {clinic.name}</p>
      </div>
      <p className="px-5 pb-24 text-center text-xs text-muted/80 md:pb-8">{t.disclaimer}</p>
    </footer>
  );
}

// Нижняя панель на телефоне
export function MobileBar({ lang = "ru" }) {
  const { clinic, waLink, t } = getContent(lang);
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a
        href={`tel:${clinic.phoneTel}`}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line font-semibold text-ink"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
        </svg>
        {t.call}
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
  );
}

// Верхняя строка: адрес, часы, телефон (уезжает при прокрутке, шапка остаётся)
export function TopBar({ lang = "ru" }) {
  const { clinic, t } = getContent(lang);
  return (
    <div className="bg-ink text-[13px] text-white/80">
      <div className="mx-auto flex h-10 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 truncate hover:text-white md:flex">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
          {clinic.address}
        </a>
        <span className="flex items-center gap-1.5">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
          {t.topHours}
        </span>
        <a href={`tel:${clinic.phoneTel}`} className="flex items-center gap-2 font-semibold text-white">
          {clinic.phoneDisplay}
          <span className="hidden font-normal text-white/60 lg:inline">· {t.topCall}</span>
        </a>
      </div>
    </div>
  );
}

// Всё вокруг страницы: шапка, футер и нижняя панель на телефоне
export function Shell({ lang = "ru", path = "", children }) {
  return (
    <>
      <TopBar lang={lang} />
      <Header lang={lang} path={path} />
      {children}
      <Footer lang={lang} />
      <MobileBar lang={lang} />
    </>
  );
}

export function DoctorCard({ d, i = 0 }) {
  return (
    <article className="reveal group overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/5" style={{ "--d": `${i * 90}ms` }}>
      <div className={`relative aspect-[4/5] overflow-hidden bg-gradient-to-br ${d.tone}`}>
        {d.photo ? (
          <img src={`${basePath}${d.photo}`} alt={`${d.name}, ${d.role}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
        ) : (
          <svg viewBox="0 0 100 125" className="absolute inset-x-0 bottom-0 h-[88%] w-full text-white/80" aria-hidden="true">
            <circle cx="50" cy="42" r="20" fill="currentColor" />
            <path d="M12 125c0-26 17-44 38-44s38 18 38 44z" fill="currentColor" />
          </svg>
        )}
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="font-display font-bold leading-snug sm:text-lg">{d.name}</h3>
        <p className="mt-1 text-sm text-muted">{d.role}</p>
        <p className="mt-3 inline-block rounded-full bg-mint px-3 py-1 text-xs font-semibold text-accent-dark">{d.exp}</p>
      </div>
    </article>
  );
}

// Заголовок внутренних страниц
export function PageHead({ title, text, crumb, lang = "ru" }) {
  return (
    <section className="bg-gradient-to-b from-mint to-white">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 md:pb-16 md:pt-16">
        <nav className="text-sm text-muted" aria-label="Навигация">
          <a href={`${basePath}${ui[lang].home}`} className="transition hover:text-accent">{ui[lang].homeCrumb}</a>
          <span className="mx-2">/</span>
          <span className="text-ink">{crumb}</span>
        </nav>
        <h1 className="reveal mt-5 font-display text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.5rem] lg:text-5xl">
          {title}
        </h1>
        {text && <p className="reveal mt-4 max-w-2xl text-lg text-muted">{text}</p>}
      </div>
    </section>
  );
}

// Блок-призыв внизу внутренних страниц
export function BottomCta({ title, text, lang = "ru" }) {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal flex flex-col items-center gap-6 rounded-[2rem] bg-mint px-6 py-12 text-center sm:px-12 md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
            <p className="mt-2 text-muted">{text}</p>
          </div>
          <WaButton lang={lang} className="w-full shrink-0 sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
