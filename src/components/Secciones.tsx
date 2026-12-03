import type { Categoria, Producto } from "@/data/carta";
import { FotoPlato } from "./FotoPlato";
import { IconoPorcion } from "./IconoPorcion";
import { Precio } from "./Precio";

/** Evita que "1.5 L" o "600 ml" se corten en dos líneas. */
const sinCortes = (texto: string) => texto.replace(/ (ml|L)\b/g, "\u00a0$1");

const visibles = (productos: Producto[]) => productos.filter((p) => p.visible !== false);

function Agotado() {
  return <span className="agotado">Agotado hoy</span>;
}

/** Combos: cada promoción con su lista y el precio en un sello. */
function Promos({ productos }: { productos: Producto[] }) {
  return (
    <ul className="promos">
      {visibles(productos).map((p) => (
        <li key={p.id} className="promo" data-agotado={p.disponible === false || undefined}>
          <div className="promo-cuerpo">
            <h3 className="promo-nombre">{p.nombre}</h3>
            {p.descripcion && <p className="item-descripcion">{p.descripcion}</p>}
            {p.incluye && (
              <ul className="promo-incluye">
                {p.incluye.map((i) => (
                  <li key={i}>{sinCortes(i)}</li>
                ))}
              </ul>
            )}
            {p.disponible === false && <Agotado />}
          </div>
          <div className="promo-sello">
            <Precio valor={p.precio} tamano="grande" />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Pollos: una "escalera" de porciones con el dibujo de cada una. */
function Porciones({ productos }: { productos: Producto[] }) {
  return (
    <>
      {visibles(productos).map((p) => {
        const agotadoTodo = p.disponible === false;
        const variantes = p.variantes ?? [{ nombre: p.nombre, precio: p.precio ?? null }];
        return (
          <div key={p.id} className="porciones-grupo">
            {p.descripcion && <p className="item-descripcion">{p.descripcion}</p>}
            <ul className="porciones" aria-label={p.nombre}>
              {variantes.map((v) => (
                <li
                  key={v.nombre}
                  className="porcion-celda"
                  data-con-foto={v.imagen ? true : undefined}
                  data-agotado={agotadoTodo || undefined}
                >
                  {v.imagen ? (
                    <FotoPlato src={v.imagen} alt={`Foto referencial de ${v.nombre}`} />
                  ) : (
                    v.porcion && <IconoPorcion porcion={v.porcion} />
                  )}
                  <span className="porcion-nombre">{v.nombre}</span>
                  <Precio valor={v.precio} tamano="grande" />
                  {agotadoTodo && <Agotado />}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </>
  );
}

/** Lista de carta: nombre a la izquierda, precio a la derecha. */
function Lista({ productos }: { productos: Producto[] }) {
  return (
    <ul className="lista">
      {visibles(productos).map((p) => {
        const agotado = p.disponible === false;
        const variantes = p.variantes ?? [];
        const sinPrecios = variantes.length > 0 && variantes.every((v) => v.precio === null);
        return (
          <li key={p.id} className="lista-item" data-agotado={agotado || undefined}>
            <div className="lista-fila">
              <div>
                <h3 className="item-nombre">{p.nombre}</h3>
                {p.descripcion && <p className="item-descripcion">{p.descripcion}</p>}
                {sinPrecios && (
                  <p className="item-descripcion">{sinCortes(variantes.map((v) => v.nombre).join(", "))}</p>
                )}
                {agotado && <Agotado />}
              </div>
              {(variantes.length === 0 || sinPrecios) && (
                <Precio valor={sinPrecios ? null : p.precio} />
              )}
            </div>
            {variantes.length > 0 && !sinPrecios && (
              <ul className="variantes">
                {variantes.map((v) => (
                  <li key={v.nombre} className="variante">
                    <span>{sinCortes(v.nombre)}</span>
                    <Precio valor={v.precio} />
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function SeccionCategoria({ categoria }: { categoria: Categoria }) {
  const Contenido = { promos: Promos, porciones: Porciones, lista: Lista }[categoria.estilo];
  return (
    <section id={categoria.id} className="seccion" aria-labelledby={`${categoria.id}-titulo`}>
      <header className="seccion-cabecera">
        <h2 id={`${categoria.id}-titulo`} className="tablon">
          {categoria.nombre}
        </h2>
        {categoria.nota && <p className="seccion-nota">{categoria.nota}</p>}
        {categoria.fotosReferenciales && <p className="seccion-referencial">Imágenes referenciales.</p>}
      </header>
      <Contenido productos={categoria.productos} />
      {categoria.aviso && <p className="seccion-aviso">{categoria.aviso}</p>}
    </section>
  );
}
