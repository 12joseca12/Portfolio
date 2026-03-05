import type { Metadata, Viewport } from "next";
import { LenisProvider } from "@/components/LenisProvider";
import { SideMenuRoot } from "@/components/SideMenuRoot";
import { FirebaseAnalyticsClient } from "@/components/FirebaseAnalyticsClient";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jose Carlos | Fullstack & Mobile",
  description: "Portfolio de Jose Carlos - Fullstack & Mobile Developer",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <LenisProvider>
          <div className="bg-grid">
            <div className="bg-grid__layer" />
            <div className="bg-grid__layer bg-grid__layer--blue" />
            <div
              className="corner-accent corner-accent--tl"
              aria-hidden="true"
            />
            <div
              className="corner-accent corner-accent--tr"
              aria-hidden="true"
            />
            <div
              className="corner-accent corner-accent--bl"
              aria-hidden="true"
            />
            <div
              className="corner-accent corner-accent--br"
              aria-hidden="true"
            />
            <FirebaseAnalyticsClient />
            <SideMenuRoot />
            <main className="main-content">{children}</main>
          </div>
        </LenisProvider>
      </body>
    </html>
  );
}

