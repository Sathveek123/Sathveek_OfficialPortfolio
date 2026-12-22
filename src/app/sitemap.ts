import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { newsEntries } from "@/lib/news";
import { projects } from "@/lib/projects";
import { resourcePages } from "@/lib/resources";
import { services } from "@/lib/services";
import { navGroups, primaryNav, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...primaryNav.map((i) => i.href),
    ...navGroups.flatMap((g) => g.items.map((i) => i.href)),
    ...projects.map((p) => `/projects/${p.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
    ...blogPosts.map((p) => `/blog/${p.slug}`),
    ...newsEntries.map((e) => `/news/${e.slug}`),
    ...Object.keys(resourcePages).map((s) => `/resources/${s}`),
    "/guides/how-to-implement-rag-system",
    "/guides/how-to-optimize-react-app",
    "/vs/langchain-vs-llamaindex",
    "/vs/pinecone-vs-weaviate",
  ];
  return paths.map((p) => ({ url: `${siteUrl}${p}` }));
}
