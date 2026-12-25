import type { MetadataRoute } from 'next';
import { getPoemSlug, getPoems } from '@/util/notion';

const site = 'https://poems.krishg.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const home: MetadataRoute.Sitemap[number] = {
    url: site,
    changeFrequency: 'never',
    priority: 1.0,
  };

  try {
    const poems = await getPoems();

    return [
      home,
      ...poems.map((poem) => ({
        url: `${site}/${getPoemSlug(poem)}`,
        lastModified: poem.properties.Written.start,
        changeFrequency: 'never' as const,
        priority: 0.8,
      })),
    ];
  } catch {
    // Notion unreachable (or no keys at build time): still serve the home page.
    return [home];
  }
}
