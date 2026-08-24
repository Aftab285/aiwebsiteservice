import { blogPosts } from './blog/posts';

export default async function sitemap() {
  const baseUrl = 'https://www.aiwebsiteservice.com';

  // Core static pages
  const staticRoutes = [
    '',
    '/blog',
    '/portfolio',
    '/services/wordpress',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Dynamic blog routes
  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date().toISOString(), // In a real app, use the post.date if it was in ISO format
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
