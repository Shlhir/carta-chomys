/**
 * DATOS DEL NEGOCIO
 * -----------------------------------------------------------------------------
 * Horario, dirección, pagos y contacto. Edita aquí y la carta se actualiza sola.
 */

export const negocio = {
  nombre: "Pollería Chomy's",
  eslogan: "El verdadero sabor del pollo a la brasa",
  direccion: "Jr. Guillermo Alcalde",
  distrito: "Chontabamba, Oxapampa, Pasco",
  /** Enlace de "Cómo llegar". Puedes pegar aquí el enlace de Google Maps del local. */
  mapa: "https://www.google.com/maps/search/?api=1&query=Poller%C3%ADa+Chomy%27s+Chontabamba",
  /** Número de WhatsApp para delivery, con código de país y sin espacios. */
  whatsapp: "51996940097",
  whatsappVisible: "996 940 097",
  /**
   * Enlace de la web principal (la que tiene el carrito de pedidos).
   * Mientras esté vacío, la carta ofrece el delivery por WhatsApp.
   */
  webPrincipal: "",
  pagos: ["Efectivo", "Yape", "Tarjeta", "Transferencia"],
  /**
   * Horario por día. Domingo = 0, lunes = 1 … sábado = 6.
   * `null` = cerrado ese día. Horas en formato 24 h.
   */
  horario: {
    0: { abre: "11:30", cierra: "23:00" },
    1: { abre: "11:30", cierra: "23:00" },
    2: { abre: "11:30", cierra: "23:00" },
    3: { abre: "11:30", cierra: "23:00" },
    4: null,
    5: { abre: "11:30", cierra: "23:00" },
    6: { abre: "11:30", cierra: "23:00" },
  } as Record<number, { abre: string; cierra: string } | null>,
  zonaHoraria: "America/Lima",
};
