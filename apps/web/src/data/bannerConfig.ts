import banners from '../../content/affiliate-banners.json';

export type BannerDetails = {
  title: string;
  cta: string;
  url: string;
  disclaimer: string;
};

export type BannerConfig = BannerDetails & {
  tag: string;
};

type BannerMap = Record<string, BannerDetails>;

const bannerConfigs = banners as BannerMap;

export function getBannerForTags(tags: string[]): BannerConfig | null {
  const lower = tags.map((tag) => tag.toLowerCase());
  for (const tag of lower) {
    const match = bannerConfigs[tag];
    if (match) {
      return { tag, ...match };
    }
  }
  const fallback = bannerConfigs.default;
  return fallback ? { tag: 'default', ...fallback } : null;
}
