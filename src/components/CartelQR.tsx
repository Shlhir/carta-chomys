"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { negocio } from "@/data/negocio";

/**
 * Cartel A6 para las mesas. El QR se arma con la dirección desde donde se abre
 * esta página, así que siempre apunta a la carta publicada.
 */
export function CartelQR() {
  const [url, setUrl] = useState("");
  const [svg, setSvg] = useState("");

  useEffect(() => {
    const destino = `${window.location.origin}/`;
    QRCode.toString(destino, {
      type: "svg",
      margin: 0,
      errorCorrectionLevel: "M",
      color: { dark: "#3a2614", light: "#ffffff" },
    }).then((codigo) => {
      setUrl(destino);
      setSvg(codigo);
    });
  }, []);

  const esLocal = /localhost|127\.0\.0\.1/.test(url);
  const urlVisible = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <main className="cartel-pantalla">
      <div className="cartel-instrucciones">
        <h1>Cartel QR para las mesas</h1>
        <p>
          Tamaño A6 (un cuarto de hoja A4). Al imprimir, elige tamaño de papel A6 o
          &ldquo;Ajustar a la página&rdquo;.
        </p>
        {esLocal && (
          <p className="cartel-alerta" role="alert">
            Este QR apunta a tu computadora y no funcionará en los celulares. Abre esta
            página desde el enlace publicado de la carta antes de imprimir.
          </p>
        )}
        <button type="button" className="boton boton-imprimir" onClick={() => window.print()}>
          Imprimir cartel
        </button>
      </div>

      <article className="cartel" aria-label="Vista previa del cartel">
        <div className="cartel-arriba">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.webp" alt={negocio.nombre} className="cartel-logo" width={480} height={409} />
        </div>
        <div className="cartel-cuerpo">
          <p className="cartel-titulo">Mira nuestra carta</p>
          <div
            className="cartel-qr"
            role="img"
            aria-label={`Código QR que abre ${urlVisible}`}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
          <p className="cartel-paso">Apunta la cámara de tu celular al código</p>
          <p className="cartel-url">{urlVisible}</p>
        </div>
        <p className="cartel-pie">Delivery al {negocio.whatsappVisible}</p>
      </article>
    </main>
  );
}
