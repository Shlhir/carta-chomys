"use client";

import { useEffect, useState } from "react";
import { estadoDelLocal, type Estado } from "@/lib/horario";

/** Aviso "Abierto ahora" / "Cerrado" calculado con la hora de Lima. */
export function EstadoLocal() {
  const [estado, setEstado] = useState<Estado | null>(null);

  useEffect(() => {
    const actualizar = () => setEstado(estadoDelLocal());
    actualizar();
    const reloj = setInterval(actualizar, 60_000);
    return () => clearInterval(reloj);
  }, []);

  return (
    <p className="estado" data-abierto={estado?.abierto ?? undefined} aria-live="polite">
      <span className="estado-punto" aria-hidden="true" />
      {/* Mientras carga la hora se muestra el horario general. */}
      {estado?.texto ?? "Viernes a miércoles, de 11:30\u00a0a.\u00a0m. a 11:00\u00a0p.\u00a0m."}
    </p>
  );
}
