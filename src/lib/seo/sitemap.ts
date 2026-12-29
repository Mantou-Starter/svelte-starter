import { EnumChangefreq, type SitemapItemLoose } from 'sitemap';

export const getSitemapEntries = (): SitemapItemLoose[] => [
  {
    url: '/',
    changefreq: EnumChangefreq.WEEKLY,
    priority: 1
  },
  { url: '/markdown' }
];
