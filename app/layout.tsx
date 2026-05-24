import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "OshRent — Аренда автомобилей в Оше",
    template: "%s | OshRent",
  },
  description:
    "Удобная и быстрая аренда автомобилей в городе Ош. Большой автопарк, прозрачные условия, бронирование онлайн.",
  keywords: ["аренда авто Ош", "прокат машин Ош", "rent a car Osh", "OshRent"],
  openGraph: {
    title: "OshRent — Аренда автомобилей в Оше",
    description:
      "Удобная и быстрая аренда автомобилей в городе Ош. Бронируйте онлайн.",
    locale: "ru_RU",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
