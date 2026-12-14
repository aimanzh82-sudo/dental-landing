import "./globals.css";
import { clinic } from "./site.config";
import { Header, Footer, MobileBar } from "./components";

export const metadata = {
  title: {
    default: `${clinic.name} — стоматология в ${clinic.cityIn}`,
    template: `%s — ${clinic.name}, стоматология в ${clinic.cityIn}`,
  },
  description:
    `Стоматология в ${clinic.cityIn}: лечение, чистка, отбеливание и имплантация зубов без боли. Честные цены, запись через WhatsApp.`,
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

// Скрипт плавного появления блоков. Работает без React, поэтому сайт
// отображается корректно даже до загрузки остального JavaScript.
const revealScript = `
document.documentElement.classList.add('js');
addEventListener('DOMContentLoaded', function () {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (e) { io.observe(e); });
});`;

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </head>
      <body className="bg-white font-sans text-ink antialiased">
        <Header />
        {children}
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
