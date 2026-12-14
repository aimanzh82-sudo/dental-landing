import BookingPage from "../BookingPage";

export const metadata = {
  title: "Онлайн-запись",
  description: "Запишитесь к стоматологу онлайн: выберите врача, услугу, дату и время. Подтверждение в WhatsApp.",
  alternates: { canonical: "/booking/", languages: { ru: "/booking/", kk: "/kz/booking/" } },
};

export default function Page() {
  return <BookingPage lang="ru" />;
}
