
import type { Metadata } from "next";
import Script from "next/script";
c

const GA_ID = "G-3P2XD09YCZ";

export const metadata: Metadata = {
  title: "pratiksa — İşini kolaylaştır",
  description: "Hesapla, dönüştür, düzenle. Günlük dijital araçlar tek yerde.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>
        {children}

        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
