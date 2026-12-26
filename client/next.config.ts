import type { NextConfig } from "next";

// Адрес сервера вшивается при сборке: в Docker его передаёт client/Dockerfile
const apiUrl = process.env.API_URL ?? "http://localhost:5100";

const nextConfig: NextConfig = {
  // Собирает сервер вместе с нужными файлами node_modules, образ выходит меньше
  output: "standalone",
  // Браузер ходит на свой же адрес /api/..., а Next передаёт запрос серверу.
  // Поэтому CORS не нужен
  rewrites: async () => [
    { source: "/api/:path*", destination: `${apiUrl}/api/:path*` },
  ],
};

export default nextConfig;
