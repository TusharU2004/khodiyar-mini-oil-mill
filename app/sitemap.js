import { guidesData } from '@/lib/guidesData';

const SITE_URL = 'https://khodiyar-oil-mill.onrender.com';

export default function sitemap() {
  const now = new Date();

  const guideEntries = guidesData.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.slug}`,
    lastModified: new Date(guide.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.78,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
      videos: [
        {
          title: 'Inside Khodiyar Oil Mill — Pure Groundnut Oil Making Process Near Rajkot',
          thumbnail_loc: `${SITE_URL}/videos/mill-poster.jpg`,
          description:
            'Take a 1-minute tour of Khodiyar Oil Mill in Motavadala, Kalavad (near Rajkot) to see how we craft 100% pure, chemical-free, traditionally steam-heated groundnut oil.',
          content_loc: `${SITE_URL}/videos/mill-process.mp4`,
          duration: 61,
          publication_date: '2026-12-23T08:30:00+05:30',
        },
      ],
    },
    {
      url: `${SITE_URL}/groundnut-oil-rajkot`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/product`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guides`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/process`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/delivery-policy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.65,
    },
    ...guideEntries,
  ];
}
