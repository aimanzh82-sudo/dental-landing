# Лендинг стоматологии (Next.js + Tailwind)

Все тексты, цены, адрес и номер WhatsApp — в одном файле: `app/site.config.js`.
⚠️ Замените номер WhatsApp (`whatsapp` и `phoneDisplay`) и адрес на свои.

## Запуск
```
npm install
npm run dev      # откройте http://localhost:3000
```

## Сборка готового сайта
```
npm run build    # статический сайт появится в папке out/ — её можно загрузить на любой хостинг (Vercel, Netlify и т.д.)
```

## Публикация
При каждом push в ветку `main` сайт автоматически собирается и публикуется на GitHub Pages
(Settings → Pages → Source: GitHub Actions).
