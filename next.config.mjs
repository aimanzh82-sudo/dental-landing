/** @type {import('next').NextConfig} */
// BASE_PATH задаётся при сборке для GitHub Pages (например "/dental-landing").
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export", // готовый статический сайт в папке out/
  basePath,
  trailingSlash: true, // страницы как /prices/index.html — работают и на GitHub Pages, и на Vercel
  images: { unoptimized: true },
};
export default nextConfig;
