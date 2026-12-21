import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://yankaiky.com.br";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/*.pdf", "/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
