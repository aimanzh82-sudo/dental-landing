import { priceList, waLink } from "../site.config";
import { Shell, PageHead, BottomCta } from "../components";
import PriceCalculator from "../PriceCalculator";

export const metadata = {
  title: "Цены на услуги",
  description: "Прайс-лист стоматологии: диагностика, лечение, отбеливание, имплантация, протезирование, детская стоматология и ортодонтия.",
};

export default function PricesPage() {
  return (
    <Shell lang="ru">
    <main>
      <PageHead
        crumb="Цены"
        title="Цены на услуги"
        text="Цены ориентировочные. Точную стоимость врач назовёт после осмотра и согласует с вами до начала лечения."
      />

      {/* Быстрые переходы по разделам */}
      <div className="sticky top-16 z-40 border-b border-line bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3 sm:px-8 [scrollbar-width:none]">
          <a href="#calculator" className="shrink-0 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-dark">
            Калькулятор
          </a>
          {priceList.map((c, i) => (
            <a key={c.category} href={`#cat-${i}`} className="shrink-0 rounded-full bg-mint px-4 py-2 text-sm font-medium text-accent-dark transition hover:bg-accent hover:text-white">
              {c.category}
            </a>
          ))}
        </div>
      </div>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl space-y-10 px-5 sm:px-8">
          {priceList.map((c, i) => (
            <div key={c.category} id={`cat-${i}`} className="reveal scroll-mt-36">
              <h2 className="font-display text-2xl font-bold">{c.category}</h2>
              <ul className="mt-4 divide-y divide-line rounded-3xl border border-line bg-white">
                {c.items.map(([name, price]) => (
                  <li key={name} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7">
                    <span>{name}</span>
                    <span className="flex items-center gap-4 sm:shrink-0">
                      <span className="font-display text-lg font-extrabold text-accent">{price}</span>
                      <a
                        href={waLink(`Здравствуйте! Хочу записаться: ${name}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex min-h-10 items-center rounded-full bg-mint px-4 text-sm font-semibold text-accent-dark transition hover:bg-accent hover:text-white sm:ml-0"
                      >
                        Записаться
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Калькулятор стоимости */}
      <section id="calculator" className="bg-mist py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="reveal mb-8 text-center">
            <p className="mb-3 font-medium text-accent">Калькулятор</p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Посчитайте стоимость лечения</h2>
            <p className="mt-3 text-muted">Отметьте услуги и укажите количество — сумма посчитается сама.</p>
          </div>
          <PriceCalculator />
        </div>
      </section>

      <BottomCta title="Не нашли нужную услугу?" text="Напишите нам — подскажем цену и подберём время приёма." />
    </main>
    </Shell>
  );
}
