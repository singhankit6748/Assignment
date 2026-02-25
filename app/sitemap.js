export default function sitemap() {
  const baseUrl = 'https://zentriva.com'
  
  const routes = [
    '',
    '/about',
    '/services',
    '/services/ai-development-company-in-india',
    '/services/custom-software-development',
    '/services/saas-development',
    '/services/mobile-app-development',
    '/case-studies',
    '/blog',
    '/contact',
    '/privacy-policy',
    '/terms'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/blog' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : route.includes('/services/') ? 0.9 : 0.8
  }))

  // Add blog posts
  const blogPosts = [
    'ai-trends-2025',
    'choose-ai-development-company',
    'scalable-saas-best-practices'
  ].map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7
  }))

  return [...routes, ...blogPosts]
}