import { carta } from "@/data/carta";
import { negocio } from "@/data/negocio";
import { EstadoLocal } from "@/components/EstadoLocal";
import { NavCategorias } from "@/components/NavCategorias";
import { SeccionCategoria } from "@/components/Secciones";
import { Pie } from "@/components/Pie";

export default function CartaPage() {
  const categorias = carta.filter((c) => c.visible !== false);

  return (
    <>
      <header className="cabecera">
        <div className="cabecera-contenido">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.webp" alt="" className="cabecera-logo" width={480} height={409} fetchPriority="high" />
          <div className="cabecera-texto">
            <h1 className="cabecera-nombre">
              <span className="sr-only">Carta de </span>
              {negocio.nombre}
            </h1>
            <p className="cabecera-eslogan">{negocio.eslogan}</p>
            <EstadoLocal />
          </div>
        </div>
      </header>

      <NavCategorias categorias={categorias.map(({ id, nombre }) => ({ id, nombre }))} />

      <main className="carta">
        {categorias.map((c) => (
          <SeccionCategoria key={c.id} categoria={c} />
        ))}
      </main>

      <Pie />
    </>
  );
}
