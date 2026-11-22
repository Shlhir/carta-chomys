import { negocio } from "@/data/negocio";
import { horarioSemanal } from "@/lib/horario";

export function Pie() {
  const semana = horarioSemanal();
  const delivery = negocio.webPrincipal
    ? { href: negocio.webPrincipal, texto: "Pedir delivery en nuestra web" }
    : {
        href: `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
          "Hola, quiero hacer un pedido para delivery."
        )}`,
        texto: `Pedir delivery al ${negocio.whatsappVisible}`,
      };

  return (
    <footer className="pie">
      <div className="pie-contenido">
        <section aria-labelledby="pie-delivery">
          <h2 id="pie-delivery" className="pie-titulo">¿Lo quieres en casa?</h2>
          <p className="pie-texto">También hacemos delivery. Escríbenos y te lo llevamos.</p>
          <a className="boton boton-delivery" href={delivery.href} target="_blank" rel="noopener noreferrer">
            {delivery.texto}
          </a>
        </section>

        <section aria-labelledby="pie-horario">
          <h2 id="pie-horario" className="pie-titulo">Horario</h2>
          <dl className="horario">
            {semana.map((d) => (
              <div key={d.dia} className="horario-fila" data-cerrado={d.cerrado || undefined}>
                <dt>{d.dia}</dt>
                <dd>{d.texto}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="pie-pagos">
          <h2 id="pie-pagos" className="pie-titulo">Formas de pago</h2>
          <ul className="pagos">
            {negocio.pagos.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="pie-ubicacion">
          <h2 id="pie-ubicacion" className="pie-titulo">Dónde estamos</h2>
          <address className="pie-texto">
            {negocio.direccion}
            <br />
            {negocio.distrito}
          </address>
          <a className="boton boton-secundario" href={negocio.mapa} target="_blank" rel="noopener noreferrer">
            Cómo llegar
          </a>
        </section>
      </div>
      <p className="pie-firma">
        {negocio.nombre}. {negocio.eslogan}.
      </p>
    </footer>
  );
}
