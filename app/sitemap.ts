// app/sitemap.ts
import type { MetadataRoute } from 'next'

const BASE_URL = 'https://blackquantumlabs.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/work',
    '/services',
    '/services/product',
    '/services/design',
    '/services/intelligence',
    '/services/infrastructure',
    '/pricing',
    '/about',
    '/contact',
  ]

  return staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/services' ? 0.9 : 0.8,
  }))
}
