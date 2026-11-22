import type { Metadata, Viewport } from "next";
import "@fontsource/lilita-one/latin-400.css";
import "@fontsource-variable/rubik/wght.css";
import "./globals.css";
import { negocio } from "@/data/negocio";

/**
 * Enlace donde se publicará la carta (por ejemplo https://carta-chomys.vercel.app).
 * Se configura en Vercel con la variable NEXT_PUBLIC_SITE_URL.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `Carta | ${negocio.nombre}`,
  description: `Carta de ${negocio.nombre} en Chontabamba: pollo a la brasa, mostros, promociones, bebidas y extras con sus precios.`,
  openGraph: {
    title: `Carta | ${negocio.nombre}`,
    description: "Pollo a la brasa, mostros, promociones, bebidas y extras.",
    locale: "es_PE",
    type: "website",
    images: ["/compartir.png"],
  },
  icons: { icon: "/icono.png", apple: "/icono.png" },
};

export const viewport: Viewport = {
  themeColor: "#FFC52E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE">
      <body>{children}</body>
    </html>
  );
}
