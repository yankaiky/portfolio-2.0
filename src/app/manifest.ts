import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yan Kaiky - Full Stack Engineer",
    short_name: "Yan Kaiky",
    description:
      "Portfólio de Yan Kaiky, Full Stack Engineer especializado em aplicações web, SaaS, APIs e soluções escaláveis.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0A",
    theme_color: "#0A0A0A",
    lang: "pt-br",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "https://yankaiky.com.br/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "https://yankaiky.com.br/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
