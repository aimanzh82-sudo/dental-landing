import { doctors, waLink } from "../site.config";
import { Shell, PageHead, BottomCta, DemoNote, basePath } from "../components";

export const metadata = {
  title: "Наши врачи",
  description: "Врачи стоматологии: терапевт, хирург-имплантолог, ортодонт и детский стоматолог. Опыт, специализация, запись в WhatsApp.",
};

export default function DoctorsPage() {
  return (
    <Shell lang="ru">
    <main>
      <PageHead
        crumb="Врачи"
        title="Наши врачи"
        text="Каждый врач ведёт своё направление. Можно записаться сразу к нужному специалисту."
      />

      <section className="pb-16 md:pb-20">
        <div className="mx-auto max-w-6xl space-y-6 px-5 sm:px-8">
          {doctors.map((d) => (
            <article key={d.name} className="reveal grid overflow-hidden rounded-3xl border border-line bg-white sm:grid-cols-[240px_1fr] md:grid-cols-[280px_1fr]">
              <div className={`relative aspect-[4/5] bg-gradient-to-br sm:aspect-auto sm:min-h-full ${d.tone}`}>
                {d.photo && (
                  <img src={`${basePath}${d.photo}`} alt={`${d.name}, ${d.role}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
                )}
              </div>
              <div className="flex flex-col p-6 sm:p-8">
                <p className="w-fit rounded-full bg-mint px-3 py-1 text-xs font-semibold text-accent-dark">{d.exp}</p>
                <h2 className="mt-4 font-display text-2xl font-bold">{d.name}</h2>
                <p className="mt-1 text-muted">{d.role}</p>
                {d.about && <p className="mt-4 max-w-xl leading-relaxed">{d.about}</p>}
                {d.skills && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {d.skills.map((s) => (
                      <li key={s} className="rounded-full border border-line px-3 py-1.5 text-sm text-muted">{s}</li>
                    ))}
                  </ul>
                )}
                <a
                  href={waLink(`Здравствуйте! Хочу записаться к врачу: ${d.name} (${d.role}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent px-6 font-semibold text-white transition hover:bg-accent-dark sm:w-fit sm:self-start"
                >
                  Записаться к врачу
                </a>
              </div>
            </article>
          ))}
          <DemoNote />
        </div>
      </section>

      <BottomCta title="Не знаете, к кому записаться?" text="Опишите, что беспокоит, — администратор подскажет нужного врача." />
    </main>
    </Shell>
  );
}
