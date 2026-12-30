import posts from "./blog-posts.json";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  content: string;
}

export const blogPosts: BlogPost[] = posts;
