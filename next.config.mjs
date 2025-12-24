/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  
  // Optimizaciones de producción
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  
  // Headers de seguridad
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },

  // Redirecciones
  async redirects() {
    return [
      {
        source: "/agendar",
        destination: "https://app.dentalink.healthatom.com/agendaonline/clinicamiro",
        permanent: false,
      },
      {
        source: "/whatsapp",
        destination: "https://wa.me/56935572986?text=Hola%2C%20quiero%20agendar%20una%20hora",
        permanent: false,
      },
    ];
  },

  // Configuración de imágenes
  images: {
    domains: ["clinicamiro.cl"],
  },
};

export default nextConfig;
