import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://coachfyx.com").replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/student/", "/api/", "/thank-you", "/webinar/thank-you"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

