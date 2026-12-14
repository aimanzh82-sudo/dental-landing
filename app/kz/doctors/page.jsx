import DoctorsPage from "../../DoctorsPage";

export const metadata = {
  title: { absolute: "Біздің дәрігерлер — Дента Бриз, Алматыдағы стоматология" },
  description: "Стоматология дәрігерлері: терапевт, хирург-имплантолог, ортодонт және балалар стоматологы. Тәжірибе, мамандану, WhatsApp арқылы жазылу.",
  alternates: { canonical: "/kz/doctors/", languages: { ru: "/doctors/", kk: "/kz/doctors/" } },
};

export default function Page() {
  return <DoctorsPage lang="kz" />;
}
