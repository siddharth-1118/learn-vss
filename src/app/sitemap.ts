import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://learn-vss.vercel.app';

  const routes = [
    '',
    '/learn',
    '/learn/from-scratch',
    '/learn/beginner',
    '/learn/intermediate',
    '/learn/advanced',
    '/learn/projects',
    '/deploy',
    '/capabilities',
    '/language',
    '/cheatsheet',
    '/programs',
    '/dsa',
    '/web-development',
    '/database',
    '/concurrency',
    '/practice',
    '/what-can-i-build',
    '/roadmap/learning',
    '/about',
    '/creator',
    '/getting-started',
    '/install',
    '/docs',
    '/docs/v3-1',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : route.startsWith('/docs') || route === '/learn' || route === '/install' ? 0.9 : 0.8,
  }));
}
