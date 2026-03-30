import { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl,             lastModified: new Date(), changeFrequency: "daily",   priority: 1 },
    { url: `${baseUrl}/cars`,   lastModified: new Date(), changeFrequency: "daily",   priority: 0.9 },
    { url: `${baseUrl}/about`,  lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/contact`,lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];

  // Dynamic car pages
  const supabase = await createClient();
  const { data: cars } = await supabase
    .from("cars")
    .select("slug, updated_at")
    .eq("is_published", true);

  const carPages: MetadataRoute.Sitemap = (cars ?? []).map((car) => ({
    url:            `${baseUrl}/cars/${car.slug}`,
    lastModified:   new Date(car.updated_at),
    changeFrequency:"weekly",
    priority:       0.8,
  }));

  return [...staticPages, ...carPages];
}
