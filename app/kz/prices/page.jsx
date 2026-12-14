import PricesPage from "../../PricesPage";

export const metadata = {
  title: { absolute: "Қызмет бағалары — Дента Бриз, Алматыдағы стоматология" },
  description: "Алматыдағы стоматологияның прайсы: диагностика, емдеу, ағарту, имплантация, протездеу, балалар стоматологиясы және ортодонтия. Құн калькуляторы.",
  alternates: { canonical: "/kz/prices/", languages: { ru: "/prices/", kk: "/kz/prices/" } },
};

export default function Page() {
  return <PricesPage lang="kz" />;
}
