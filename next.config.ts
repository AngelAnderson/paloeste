import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 15 dic 2026: paloeste no mandaba ningún encabezado de seguridad. Los mismos 3 que ya usa el Mapa
  // (vercel.json de MapaDeCaboRojo): que no lo metan en un marco ajeno, que el navegador no adivine
  // tipos de archivo, y que al salir del sitio solo viaje el origen.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/vitrina/luis-david-refrigeration/:path*",
        destination: "/vitrina/luis-david-refrigeracion/:path*",
        permanent: true,
      },
      {
        source: "/negocio/luis-david-refrigeration/:path*",
        destination: "/negocio/luis-david-refrigeracion/:path*",
        permanent: true,
      },
      {
        source: "/api/vitrina/stats/luis-david-refrigeration",
        destination: "/api/vitrina/stats/luis-david-refrigeracion",
        permanent: true,
      },
      {
        // 29 oct 2026: "¿Dónde comemos hoy?" vive en el Mapa (única copia).
        source: "/ruta-joyuda",
        destination: "https://www.mapadecaborojo.com/ruta-joyuda",
        permanent: true,
      },
      {
        source: "/admin/municipio",
        destination: "https://www.mapadecaborojo.com/admin/municipio",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
