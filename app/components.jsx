import { clinic, waLink, showDemoNote } from "./site.config";

// Общие части сайта: шапка, футер, кнопки, карточка врача.

export const basePath = process.env.BASE_PATH || "";

// Пункты меню. Ссылки на страницы — с "/" в конце.
export const nav = [
  ["/prices/", "Цены"],
  ["/doctors/", "Врачи"],
  ["/#reviews", "Отзывы"],
  ["/#faq", "Вопросы"],
  ["/#contacts", "Контакты"],
];

export function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43zm8.03-17.46A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.4l5.83-1.53a11.3 11.3 0 0 0 5.61 1.43h.01c6.25 0 11.34-5.09 11.35-11.34 0-3.03-1.18-5.88-3.32-8.02z" />
    </svg>
  );
}

export function WaButton({ children = "Написать в WhatsApp", className = "", text }) {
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

export function DemoNote() {
  if (!showDemoNote) return null;
  return (
    <p className="mx-auto mt-6 w-fit rounded-full border border-dashed border-accent/40 px-4 py-1.5 text-center text-xs text-muted">
      Пример наполнения — замените на реальные данные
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

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href={`${basePath}/`} className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M12 5c-1.3-1.3-4-1.6-5.4-.2-1.5 1.5-1 4.3-.2 6.5.6 1.6.7 3.2 1.2 4.8.3 1.3 1.7 1.5 2.2.1.5-1.4.7-3.4 2.2-3.4s1.7 2 2.2 3.4c.5 1.4 1.9 1.2 2.2-.1.5-1.6.6-3.2 1.2-4.8.8-2.2 1.3-5-.2-6.5C16 3.4 13.3 3.7 12 5z" />
            </svg>
          </span>
          {clinic.name}
        </a>
        <nav className="hidden items-center gap-8 text-[15px] text-muted md:flex">
          {nav.map(([href, label]) => (
            <a key={href} href={`${basePath}${href}`} className="transition hover:text-accent">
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
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display text-lg font-extrabold">{clinic.name}</p>
          <p className="mt-1 text-sm text-muted">Стоматологическая клиника · {clinic.address}</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
          {nav.map(([href, label]) => (
            <a key={href} href={`${basePath}${href}`} className="transition hover:text-accent">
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
  );
}

export function MobileBar() {
  return (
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
  );
}

export function DoctorCard({ d, i = 0 }) {
  return (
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
  );
}

// Заголовок внутренних страниц
export function PageHead({ title, text, crumb }) {
  return (
    <section className="bg-gradient-to-b from-mint to-white">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 md:pb-16 md:pt-16">
        <nav className="text-sm text-muted" aria-label="Навигация">
          <a href={`${basePath}/`} className="transition hover:text-accent">Главная</a>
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
export function BottomCta({ title, text }) {
  return (
    <section className="pb-20 md:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal flex flex-col items-center gap-6 rounded-[2rem] bg-mint px-6 py-12 text-center sm:px-12 md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
            <p className="mt-2 text-muted">{text}</p>
          </div>
          <WaButton className="w-full shrink-0 sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
