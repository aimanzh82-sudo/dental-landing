import "./globals.css";
import { clinic, siteUrl } from "./site.config";

const title = `${clinic.name} — стоматология в ${clinic.cityIn}`;
const description = `Стоматология в ${clinic.cityIn}: лечение, чистка, отбеливание и имплантация зубов без боли. Честные цены, онлайн-запись через WhatsApp.`;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s — ${clinic.name}, стоматология в ${clinic.cityIn}` },
  description,
  keywords: ["стоматология Алматы", "лечение зубов", "имплантация", "отбеливание зубов", "детский стоматолог"],
  alternates: { canonical: "/", languages: { ru: "/", kk: "/kz/" } },
  // Превью ссылки в WhatsApp, Telegram, Instagram и т.д.
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: clinic.name,
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b9fa6",
};

// Маленькие скрипты без React — работают сразу при загрузке страницы:
// 1) язык страницы для казахской версии; 2) плавное появление блоков;
// 3) тень у шапки при прокрутке; 4) «бегущие» цифры в блоке со статистикой.
const pageScript = `
var de = document.documentElement;
de.classList.add('js');
if (/\\/kz\\//.test(location.pathname)) de.lang = 'kk';
addEventListener('DOMContentLoaded', function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.getElementById('site-header');
  var onScroll = function () { if (header) header.classList.toggle('scrolled', scrollY > 8); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  function countUp(el) {
    var txt = el.textContent, m = txt.match(/\\d[\\d\\s]*/);
    if (!m || reduce) return;
    var target = parseInt(m[0].replace(/\\s/g, ''), 10), start = null, dur = 1200;
    function fmt(n) { return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ' '); }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = txt.replace(m[0].trim(), fmt(Math.round(target * e)));
      if (p < 1) requestAnimationFrame(step); else el.textContent = txt;
    }
    requestAnimationFrame(step);
  }

  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('.count').forEach(countUp);
      io.unobserve(e.target);
    });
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
        <script dangerouslySetInnerHTML={{ __html: pageScript }} />
      </head>
      <body className="bg-white font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
