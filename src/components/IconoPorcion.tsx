type Props = { porcion: 1 | 2 | 4 | 8 };

/**
 * Plato visto desde arriba con la porción de pollo pintada.
 * 8 = 1/8, 4 = 1/4, 2 = 1/2, 1 = pollo entero.
 */
export function IconoPorcion({ porcion }: Props) {
  const c = 32;
  const r = 22;
  const angulo = (2 * Math.PI) / porcion;
  // Empieza arriba (las 12) y avanza en sentido horario.
  const x = c + r * Math.sin(angulo);
  const y = c - r * Math.cos(angulo);
  const arcoLargo = angulo > Math.PI ? 1 : 0;

  return (
    <svg viewBox="0 0 64 64" className="icono-porcion" aria-hidden="true" focusable="false">
      <circle cx={c} cy={c} r={29} className="plato" />
      <circle cx={c} cy={c} r={r} className="plato-fondo" />
      {porcion === 1 ? (
        <circle cx={c} cy={c} r={r} className="porcion" />
      ) : (
        <path
          d={`M${c} ${c} L${c} ${c - r} A${r} ${r} 0 ${arcoLargo} 1 ${x.toFixed(2)} ${y.toFixed(2)} Z`}
          className="porcion"
        />
      )}
    </svg>
  );
}
