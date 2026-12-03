/**
 * CARTA DE POLLERÍA CHOMY'S
 * -----------------------------------------------------------------------------
 * Este es el ÚNICO archivo que necesitas editar para cambiar la carta.
 *
 * - precio: número en soles, sin "S/" (la página lo agrega sola).
 *   Si escribes `null`, la carta muestra "Precio por confirmar".
 * - disponible: false  → el plato se ve en gris con el aviso "Agotado hoy".
 * - visible: false     → el plato (o la categoría) no aparece en la carta.
 * - porcion (solo pollos): 8 = 1/8, 4 = 1/4, 2 = 1/2, 1 = pollo entero.
 *   Sirve para dibujar el iconito de la porción cuando no hay foto.
 * - imagen: enlace de la foto del plato. Puede ser de Unsplash o una foto
 *   propia guardada en la carpeta `public/fotos` (por ejemplo "/fotos/cuarto.jpg").
 *   Si la borras, vuelve a aparecer el iconito.
 * - fotosReferenciales (en la categoría): muestra el aviso "Imágenes referenciales".
 *   Cuando pongas fotos reales del local, cámbialo a `false`.
 *
 * Para agregar un plato: copia un bloque { ... } completo y cambia sus datos.
 * Para cambiar el orden: mueve el bloque más arriba o más abajo.
 */

export type Precio = number | null;

export type Variante = {
  nombre: string;
  precio: Precio;
  /** Solo para pollos: 8, 4, 2 o 1 (pollo entero). */
  porcion?: 1 | 2 | 4 | 8;
  /** Foto del plato (enlace). */
  imagen?: string;
};

export type Producto = {
  id: string;
  nombre: string;
  descripcion?: string;
  /** Lista de lo que trae (para promociones). */
  incluye?: string[];
  /** Precio único. Si el producto tiene tamaños, usa `variantes`. */
  precio?: Precio;
  variantes?: Variante[];
  disponible?: boolean;
  visible?: boolean;
};

export type Categoria = {
  id: string;
  nombre: string;
  /** Nota corta debajo del título. */
  nota?: string;
  /**
   * Cómo se dibuja la categoría:
   * - "promos":    tarjetas grandes con lo que incluye cada combo.
   * - "porciones": escalera de porciones con iconito (para pollos).
   * - "lista":     lista simple de carta (bebidas, extras, etc.).
   */
  estilo: "promos" | "porciones" | "lista";
  /** Aviso fijo bajo la categoría (por ejemplo, para cervezas). */
  aviso?: string;
  /** Muestra "Imágenes referenciales" bajo el título. */
  fotosReferenciales?: boolean;
  visible?: boolean;
  productos: Producto[];
};

export const carta: Categoria[] = [
  {
    id: "promociones",
    nombre: "Promociones",
    nota: "Todas con papas fritas, ensalada y cremas.",
    estilo: "promos",
    productos: [
      {
        id: "promo-1",
        nombre: "Promoción 1",
        incluye: ["1/2 pollo a la brasa", "Gaseosa de 600 ml"],
        precio: 35,
      },
      {
        id: "promo-2",
        nombre: "Promoción 2",
        incluye: ["1 pollo a la brasa", "1/4 de pollo a la brasa", "Gaseosa de 1.5 L"],
        precio: 75,
      },
      {
        id: "promo-3",
        nombre: "Promoción 3",
        incluye: ["1 pollo a la brasa", "Porción de chaufa", "Gaseosa de 1.5 L"],
        precio: 75,
      },
      {
        id: "promo-4",
        nombre: "Promoción 4",
        incluye: ["4 presas de 1/4 de broster", "Gaseosa de 1.5 L"],
        precio: 93,
      },
      {
        id: "promo-5",
        nombre: "Promoción 5",
        incluye: ["1 pollo a la brasa", "1/2 pollo a la brasa", "Gaseosa de 2.25 L"],
        precio: 100,
      },
    ],
  },
  {
    id: "pollos",
    nombre: "Pollos a la brasa",
    nota: "Con papas fritas, ensalada y cremas.",
    estilo: "porciones",
    // Fotos de Unsplash (uso libre). Reemplázalas por fotos del local cuando las tengas.
    fotosReferenciales: true,
    productos: [
      {
        id: "pollo-a-la-brasa",
        nombre: "Pollo a la brasa",
        variantes: [
          {
            nombre: "1/8 de pollo",
            precio: 12,
            porcion: 8,
            imagen: "https://images.unsplash.com/photo-1580217593608-61931cefc821",
          },
          {
            nombre: "1/4 de pollo",
            precio: 17,
            porcion: 4,
            imagen: "https://images.unsplash.com/photo-1684262388062-b9c20672a0e0",
          },
          {
            nombre: "1/2 pollo",
            precio: 33,
            porcion: 2,
            imagen: "https://images.unsplash.com/photo-1630564510761-a560db92a09b",
          },
          {
            nombre: "Pollo entero",
            precio: 64,
            porcion: 1,
            imagen: "https://images.unsplash.com/photo-1762154194962-cccc677be031",
          },
        ],
      },
    ],
  },
  {
    id: "mostros",
    nombre: "Mostros",
    nota: "Con papas fritas, ensalada y cremas.",
    estilo: "porciones",
    fotosReferenciales: true,
    productos: [
      {
        id: "mostro",
        nombre: "Mostro",
        variantes: [
          {
            nombre: "1/8 mostrito",
            precio: 15,
            porcion: 8,
            imagen: "https://images.unsplash.com/photo-1772729440931-e8efd3adc748",
          },
          {
            nombre: "1/4 mostro",
            precio: 20,
            porcion: 4,
            imagen: "https://images.unsplash.com/photo-1772693471187-6e7d364f99ee",
          },
        ],
      },
    ],
  },
  {
    id: "bebidas",
    nombre: "Bebidas",
    estilo: "lista",
    // Oculta hasta tener los precios. Cámbialo a `true` cuando los pongas.
    visible: false,
    productos: [
      {
        id: "inca-kola",
        nombre: "Inca Kola",
        variantes: [
          { nombre: "Personal", precio: null },
          { nombre: "1 L", precio: null },
          { nombre: "1.5 L", precio: null },
          { nombre: "2.25 L", precio: null },
        ],
      },
      {
        id: "coca-cola",
        nombre: "Coca-Cola",
        variantes: [
          { nombre: "Personal", precio: null },
          { nombre: "1 L", precio: null },
          { nombre: "1.5 L", precio: null },
          { nombre: "2.25 L", precio: null },
        ],
      },
      { id: "agua", nombre: "Agua San Luis", descripcion: "Con gas o sin gas", precio: null },
      {
        id: "frugos",
        nombre: "Frugos del Valle",
        variantes: [
          { nombre: "Personal", precio: null },
          { nombre: "1 L", precio: null },
        ],
      },
    ],
  },
  {
    id: "extras",
    nombre: "Extras",
    estilo: "lista",
    // Oculta hasta tener los precios. Cámbialo a `true` cuando los pongas.
    visible: false,
    productos: [
      { id: "papas", nombre: "Porción de papas fritas", precio: null },
      { id: "chaufa", nombre: "Porción de arroz chaufa", precio: null },
      { id: "arroz", nombre: "Porción de arroz blanco", precio: null },
      { id: "ensalada", nombre: "Porción de ensalada", precio: null },
      { id: "cremas", nombre: "Cremas adicionales", precio: null },
    ],
  },
  {
    id: "cervezas",
    nombre: "Cervezas",
    estilo: "lista",
    aviso: "Prohibida la venta de bebidas alcohólicas a menores de 18 años.",
    // Oculta hasta confirmar marcas, tamaños y precios.
    visible: false,
    productos: [],
  },
];
