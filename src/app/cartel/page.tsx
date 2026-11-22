import type { Metadata } from "next";
import { CartelQR } from "@/components/CartelQR";
import "./cartel.css";

export const metadata: Metadata = {
  title: "Cartel QR para imprimir",
  // Página interna: no debe aparecer en Google.
  robots: { index: false, follow: false },
};

export default function CartelPage() {
  return <CartelQR />;
}
