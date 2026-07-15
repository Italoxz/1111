import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GeoFuture — Monitoramento Ambiental Amazônia Legal",
  description: "Risco de incêndio e tendência de desmatamento por município, calculados inteiramente no navegador a partir de matemática determinística.",
};

export const viewport: Viewport = {
  themeColor: "#0E1A15",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen" style={{ background: "#0E1A15", fontFamily: "'Inter', system-ui, sans-serif", color: "#F2EFE6" }}>
        {children}
      </body>
    </html>
  );
}