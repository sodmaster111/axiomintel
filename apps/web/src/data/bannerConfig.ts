export type BannerConfig = {
  tag: string;
  headline: string;
  body: string;
  ctaText: string;
  ctaUrl: string;
};

export const bannerConfigs: BannerConfig[] = [
  {
    tag: 'ai',
    headline: 'AI stack picks',
    body: 'Tools we actually use while shipping AI workflows.',
    ctaText: 'See the stack',
    ctaUrl: 'https://example.com/ai-stack'
  },
  {
    tag: 'infra',
    headline: 'Infra picks',
    body: 'Reliable infra choices we recommend for production.',
    ctaText: 'Explore providers',
    ctaUrl: 'https://example.com/infra'
  }
];

export function getBannerForTags(tags: string[]): BannerConfig | null {
  const lower = tags.map((tag) => tag.toLowerCase());
  return bannerConfigs.find((config) => lower.includes(config.tag)) ?? null;
}
