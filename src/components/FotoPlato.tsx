type Props = { src: string; alt: string };

/** Para fotos de Unsplash pide el tamaño justo; las fotos propias se usan tal cual. */
function tamano(src: string, ancho: number) {
  if (!src.includes("images.unsplash.com")) return src;
  const alto = Math.round((ancho * 3) / 4);
  return `${src}?w=${ancho}&h=${alto}&fit=crop&crop=entropy&auto=format&q=70`;
}

/** Foto del plato en formato 4:3. Se carga solo cuando el cliente baja hasta ella. */
export function FotoPlato({ src, alt }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="foto-plato"
      src={tamano(src, 400)}
      srcSet={`${tamano(src, 400)} 400w, ${tamano(src, 800)} 800w`}
      sizes="(min-width: 640px) 170px, 45vw"
      alt={alt}
      width={400}
      height={300}
      loading="lazy"
      decoding="async"
    />
  );
}
