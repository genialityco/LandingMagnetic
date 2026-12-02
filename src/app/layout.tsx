import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./landing.css";

export const metadata: Metadata = {
  title: { default: "Magnetic · Bingos Especiales", template: "%s" },
  description: "Bingos Especiales para eventos presenciales y virtuales. Magnetic by Geniality.",
  // Favicon administrable (Ajustes › Sitio); ver app/site-icon/route.ts.
  icons: { icon: "/site-icon", shortcut: "/site-icon" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
