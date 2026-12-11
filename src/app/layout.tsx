import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { personal } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: `${personal.fullName} — Portofolio`,
    template: `%s — ${personal.fullName}`,
  },
  description: personal.aboutShort,
  keywords: [
    "Bima Adhasetra Yodha Pamungkas",
    "Teknik Telekomunikasi",
    "DWDM",
    "Optical Transport",
    "IoT",
    "Sistem Tertanam",
    "Portofolio",
  ],
  authors: [{ name: personal.fullName }],
  openGraph: {
    title: `${personal.fullName} — Portofolio`,
    description: personal.aboutShort,
    locale: "id_ID",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable} ${mono.variable} dark`} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
