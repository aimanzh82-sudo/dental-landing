import DoctorsPage from "../DoctorsPage";

export const metadata = {
  title: "Наши врачи",
  description: "Врачи стоматологии: терапевт, хирург-имплантолог, ортодонт и детский стоматолог. Опыт, специализация, запись в WhatsApp.",
  alternates: { canonical: "/doctors/", languages: { ru: "/doctors/", kk: "/kz/doctors/" } },
};

export default function Page() {
  return <DoctorsPage lang="ru" />;
}
