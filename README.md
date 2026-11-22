# Carta virtual de Pollería Chomy's

Este es el menú que los clientes abren al escanear el QR de la mesa. Solo sirve para ver la carta: no tiene carrito. Los clientes le piden al mozo.

- `/` es la carta.
- `/cartel` es el cartel QR para imprimir. No aparece en Google.

## 1. Ver la carta en tu computadora

Abre una terminal dentro de esta carpeta y escribe:

```bash
npm install     # solo la primera vez
npm run dev
```

Luego abre http://localhost:3000 en el navegador. Cada vez que guardes un archivo, la página se actualiza sola.

## 2. Cambiar precios, platos y promociones

Todo está en **`src/data/carta.ts`**. No necesitas tocar ningún otro archivo.

| Quiero…                        | Qué hago                                                         |
| ------------------------------ | ---------------------------------------------------------------- |
| Cambiar un precio              | Cambio el número de `precio: 16` (sin "S/")                      |
| Marcar un plato como agotado   | Le agrego `disponible: false,`                                   |
| Ocultar un plato o categoría   | Le agrego `visible: false,`                                      |
| Agregar una promoción          | Copio un bloque `{ id: "promo-5", ... }` completo y edito sus datos |
| Mostrar bebidas y extras       | Pongo sus precios y cambio `visible: false` por `visible: true`  |

Si un precio es `null`, la carta muestra "Precio por confirmar".

**Bebidas, extras y cervezas** ya están creadas, pero ocultas hasta que tengas sus precios. Las cervezas muestran solas el aviso de venta solo a mayores de 18 años.

## 3. Cambiar horario, dirección o teléfono

Todo está en **`src/data/negocio.ts`**:

- `horario`: va del 0 (domingo) al 6 (sábado). Si un día dice `null`, ese día cierra (ahora es el jueves). El aviso "Abierto ahora" o "Cerrado" usa la hora de Lima.
- `webPrincipal`: pega aquí el enlace de la web principal cuando esté publicada. El botón de delivery llevará a la web en lugar de a WhatsApp.
- `mapa`: puedes pegar aquí el enlace de Google Maps del local.

Para cambiar el logo, reemplaza `public/logo.webp` por otro archivo con el mismo nombre.

## 4. Publicar en internet (Vercel, gratis)

1. Sube esta carpeta a un repositorio nuevo en tu GitHub, por ejemplo `carta-chomys`.
2. En https://vercel.com, entra con tu GitHub, pulsa **Add New → Project** y elige el repositorio.
3. En **Environment Variables**, agrega `NEXT_PUBLIC_SITE_URL` con el enlace que te dará Vercel, por ejemplo `https://carta-chomys.vercel.app`.
4. Pulsa **Deploy**.

Después de esto, cada cambio que subas a GitHub se publica solo en uno o dos minutos.

## 5. Imprimir el cartel QR de las mesas

1. **Primero publica la carta.** Luego abre `https://TU-ENLACE/cartel` desde el navegador. No lo hagas desde localhost, porque el QR apuntaría a tu computadora y la página te lo advierte.
2. Pulsa **Imprimir cartel**. Elige papel A6 o "Ajustar a la página".
3. Antes de imprimir muchos, escanea uno con tu celular para comprobar que funciona.

El QR se genera solo con la dirección real de la carta. Si algún día cambias de dominio, vuelves a imprimir y listo.

## Comandos

```bash
npm run dev     # ver en tu computadora
npm run build   # generar la versión final (carpeta out)
npm run lint    # revisar el código
```
