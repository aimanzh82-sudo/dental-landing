import BookingPage from "../../BookingPage";

export const metadata = {
  title: { absolute: "Онлайн жазылу — Дента Бриз, Алматыдағы стоматология" },
  description: "Стоматологқа онлайн жазылыңыз: дәрігерді, қызметті, күн мен уақытты таңдаңыз. Растау WhatsApp арқылы.",
  alternates: { canonical: "/kz/booking/", languages: { ru: "/booking/", kk: "/kz/booking/" } },
};

export default function Page() {
  return <BookingPage lang="kz" />;
}
