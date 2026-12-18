import { getBlogPosts } from "@/app/blog/utils";
import { BlogPost } from "@/types/blog-post";
import { getProjects, hasDetailPage } from "@/content/projects";

export const baseUrl = "https://profile.azharfr.me";

export default async function sitemap() {
  const today = new Date().toISOString().split("T")[0];

  const blogs = getBlogPosts().map((post: BlogPost) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const projects = getProjects()
    .filter(hasDetailPage)
    .map((project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: today,
    }));

  const routes = ["", "/projects", "/experience", "/contact", "/blog", "/music"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: today,
    }),
  );

  return [...routes, ...projects, ...blogs];
}
