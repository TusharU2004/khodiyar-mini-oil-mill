export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'],
    },
    sitemap: 'https://khodiyar-oil-mill.onrender.com/sitemap.xml',
  };
}
