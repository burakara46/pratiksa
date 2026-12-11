import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "pratiksa — İşini kolaylaştır",
  description: "Hesapla, dönüştür, düzenle. Günlük dijital araçlar tek yerde.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}