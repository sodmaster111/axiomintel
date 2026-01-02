import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { getPostExcerpt } from '../utils/posts';

export async function GET(context) {
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  return rss({
    title: 'AxiomIntel',
    description: 'Signal-rich AI research and systems intelligence.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: getPostExcerpt(post),
      link: `/posts/${post.slug}`
    }))
  });
}
