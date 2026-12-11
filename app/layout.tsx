import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Opua Mesa Artesanías — Hilos, Telar y Chaquira Checa en Cali, Colombia",
  description:
    "Taller artesanal en la Colina de San Antonio, Santiago de Cali. Joyería tejida a mano en telar de madera, hilos encerados y chaquira calibrada checa con raíz colombiana.",
  openGraph: {
    title: "Opua Mesa Artesanías — Hilos, Telar y Chaquira Checa en Cali, Colombia",
    description:
      "Joyería ancestral y tejidos de chaquira calibrada checa hechos a mano en San Antonio, Cali, con envíos a toda Colombia.",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es-CO"
      className={cn(
        plusJakarta.variable,
        fraunces.variable,
        ibmPlexMono.variable
      )}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-[#9E3524]/15 selection:text-[#1F1B16]">
        {children}
      </body>
    </html>
  );
}
