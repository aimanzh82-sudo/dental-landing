import { getContent } from "./i18n";
import { Shell, PageHead, WaButton } from "./components";
import BookingForm from "./BookingForm";

// Страница онлайн-записи. Одна для русской (/booking/) и казахской (/kz/booking/) версии.
export default function BookingPage({ lang = "ru" }) {
  const { clinic, t } = getContent(lang);
  return (
    <Shell lang={lang} path="booking/">
      <main>
        <PageHead lang={lang} crumb={t.bookingKicker} title={t.bookingTitle} text={t.bookingText} />
        <section className="pb-20 md:pb-28">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_340px]">
            <div className="reveal rounded-[2rem] border border-line bg-white p-6 shadow-xl shadow-accent/5 sm:p-10">
              <BookingForm lang={lang} />
            </div>
            <aside className="reveal space-y-4 lg:sticky lg:top-24 lg:h-fit" style={{ "--d": "120ms" }}>
              <div className="rounded-3xl bg-mint p-6">
                <p className="text-sm text-muted">{t.hours}</p>
                <ul className="mt-2 divide-y divide-line/70">
                  {clinic.hours.map((h) => (
                    <li key={h.days} className="flex justify-between gap-4 py-2.5">
                      <span>{h.days}</span>
                      <span className="font-semibold">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl bg-mint p-6">
                <p className="text-sm text-muted">{t.address}</p>
                <p className="mt-1 font-display text-lg font-bold">{clinic.address}</p>
                <p className="mt-1 text-muted">{clinic.addressNote}</p>
                <a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent-dark hover:underline">
                  {t.openMap}
                </a>
              </div>
              <WaButton lang={lang} className="w-full">{clinic.phoneDisplay}</WaButton>
            </aside>
          </div>
        </section>
      </main>
    </Shell>
  );
}
