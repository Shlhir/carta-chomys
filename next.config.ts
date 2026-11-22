import type { NextConfig } from "next";

if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    "\n⚠️  Falta NEXT_PUBLIC_SITE_URL. Configúrala en Vercel con el enlace de la carta " +
      "(por ejemplo https://carta-chomys.vercel.app) para que la vista previa al compartir funcione.\n"
  );
}

const nextConfig: NextConfig = {
  // Genera una página estática (carpeta `out`), rápida y gratis de publicar.
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
