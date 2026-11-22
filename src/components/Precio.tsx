import type { Precio as TipoPrecio } from "@/data/carta";

type Props = {
  valor: TipoPrecio | undefined;
  tamano?: "normal" | "grande";
  className?: string;
};

/** Muestra un precio en soles: "S/ 16.00", con los soles en grande. */
export function Precio({ valor, tamano = "normal", className = "" }: Props) {
  if (valor === null || valor === undefined) {
    return <span className={`precio-pendiente ${className}`}>Precio por confirmar</span>;
  }
  const [enteros, decimales] = valor.toFixed(2).split(".");
  return (
    <span className={`precio precio-${tamano} ${className}`} data-cifras={enteros.length}>
      {/* Texto para lectores de pantalla; lo visible es solo decorativo. */}
      <span className="sr-only">S/ {valor.toFixed(2)}</span>
      <span className="precio-moneda" aria-hidden="true">
        S/
      </span>
      <span className="precio-monto" aria-hidden="true">
        {enteros}
        <span className="precio-decimales">.{decimales}</span>
      </span>
    </span>
  );
}
