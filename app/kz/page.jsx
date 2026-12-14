import HomePage from "../HomePage";
import { Shell } from "../components";
import { clinic } from "../site.config";

// Главная страница на казахском (адрес /kz/)
export const metadata = {
  title: { absolute: `${clinic.name} — Алматыдағы стоматология` },
  description: "Алматыдағы стоматология: тісті ауыртпай емдеу, тазалау, ағарту және имплантация. Әділ баға, WhatsApp арқылы жазылу.",
  alternates: { canonical: "/kz/", languages: { ru: "/", kk: "/kz/" } },
  openGraph: { locale: "kk_KZ", url: "/kz/" },
};

export default function HomeKz() {
  return (
    <Shell lang="kz">
      <HomePage lang="kz" />
    </Shell>
  );
}
