import PricesPage from "../PricesPage";

export const metadata = {
  title: "Цены на услуги",
  description: "Прайс-лист стоматологии в Алматы: диагностика, лечение, отбеливание, имплантация, протезирование, детская стоматология и ортодонтия. Калькулятор стоимости.",
  alternates: { canonical: "/prices/", languages: { ru: "/prices/", kk: "/kz/prices/" } },
};

export default function Page() {
  return <PricesPage lang="ru" />;
}
