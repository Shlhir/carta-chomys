"use client";

import { useEffect, useRef, useState } from "react";

type Props = { categorias: { id: string; nombre: string }[] };

/**
 * Barra fija con las categorías. Marca la categoría que se está viendo
 * y la mantiene visible dentro de la barra al deslizar.
 */
export function NavCategorias({ categorias }: Props) {
  const [activa, setActiva] = useState(categorias[0]?.id);
  const barra = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const secciones = categorias
      .map((c) => document.getElementById(c.id))
      .filter((s): s is HTMLElement => s !== null);

    const calcular = () => {
      // La activa es la última sección cuyo título ya pasó por debajo de la barra.
      const limite = 120;
      let actual = secciones[0]?.id;
      for (const s of secciones) {
        if (s.getBoundingClientRect().top - limite <= 0) actual = s.id;
      }
      // Al llegar al final de la página, se marca la última.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        actual = secciones[secciones.length - 1]?.id ?? actual;
      }
      setActiva(actual);
    };

    calcular();
    window.addEventListener("scroll", calcular, { passive: true });
    window.addEventListener("resize", calcular);
    return () => {
      window.removeEventListener("scroll", calcular);
      window.removeEventListener("resize", calcular);
    };
  }, [categorias]);

  useEffect(() => {
    const enlace = barra.current?.querySelector<HTMLElement>(`[data-id="${activa}"]`);
    const contenedor = barra.current;
    if (!enlace || !contenedor) return;
    const izquierda = enlace.offsetLeft - contenedor.clientWidth / 2 + enlace.clientWidth / 2;
    contenedor.scrollTo({ left: izquierda, behavior: "smooth" });
  }, [activa]);

  return (
    <nav className="nav-categorias" aria-label="Categorías de la carta">
      <div ref={barra} className="nav-categorias-lista">
        {categorias.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            data-id={c.id}
            className="nav-chip"
            aria-current={activa === c.id ? "true" : undefined}
          >
            {c.nombre}
          </a>
        ))}
      </div>
    </nav>
  );
}
