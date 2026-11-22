import { negocio } from "@/data/negocio";

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

/** Día de la semana (0-6) y minutos desde medianoche, en la hora de Lima. */
function ahoraEnLima(fecha: Date) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: negocio.zonaHoraria,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(fecha);
  const valor = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? "";
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(valor("weekday"));
  return { dia, minutos: Number(valor("hour")) * 60 + Number(valor("minute")) };
}

function aMinutos(hora: string) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

/** "23:00" → "11:00 p. m." */
export function horaLegible(hora: string) {
  const [h, m] = hora.split(":").map(Number);
  // Espacios que no se cortan, para que "p. m." no quede solo en otra línea.
  const sufijo = h < 12 ? "a.\u00a0m." : "p.\u00a0m.";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")}\u00a0${sufijo}`;
}

export type Estado = { abierto: boolean; texto: string };

export function estadoDelLocal(fecha = new Date()): Estado {
  const { dia, minutos } = ahoraEnLima(fecha);
  const hoy = negocio.horario[dia];

  if (hoy && minutos >= aMinutos(hoy.abre) && minutos < aMinutos(hoy.cierra)) {
    return { abierto: true, texto: `Abierto ahora, hasta las ${horaLegible(hoy.cierra)}` };
  }
  if (hoy && minutos < aMinutos(hoy.abre)) {
    return { abierto: false, texto: `Cerrado, abre hoy a las ${horaLegible(hoy.abre)}` };
  }
  for (let i = 1; i <= 7; i++) {
    const siguiente = (dia + i) % 7;
    const horario = negocio.horario[siguiente];
    if (horario) {
      const cuando = i === 1 ? "mañana" : `el ${DIAS[siguiente]}`;
      return { abierto: false, texto: `Cerrado, abre ${cuando} a las ${horaLegible(horario.abre)}` };
    }
  }
  return { abierto: false, texto: "Cerrado" };
}

/** Horario de la semana empezando el lunes, para mostrarlo en el pie. */
export function horarioSemanal() {
  return [1, 2, 3, 4, 5, 6, 0].map((d) => {
    const h = negocio.horario[d];
    return {
      dia: DIAS[d].charAt(0).toUpperCase() + DIAS[d].slice(1),
      texto: h ? `${horaLegible(h.abre)} a ${horaLegible(h.cierra)}` : "Cerrado",
      cerrado: !h,
      indice: d,
    };
  });
}
