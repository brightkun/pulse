import type { Metadata } from "next";
import { ReactNode } from "react";
import { QueryProvider } from "@/providers/QueryProvider";
import "@/styles/globals.scss";

export const metadata: Metadata = {
  title: "pulse",
  description: "Доступность сайтов: аптайм, время ответа и история сбоев",
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="ru">
    <body>
      <QueryProvider>{children}</QueryProvider>
    </body>
  </html>
);

export default RootLayout;
