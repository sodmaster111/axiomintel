import type { CollectionEntry } from 'astro:content';

function stripMarkdown(input: string) {
  return input
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/!\[[^\]]*]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
    .replace(/[#>*_]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getPostExcerpt(post: CollectionEntry<'posts'>, maxLength = 180) {
  const description = post.data.description ?? post.data.excerpt;
  if (description) {
    return description;
  }
  const cleaned = stripMarkdown(post.body);
  if (cleaned.length <= maxLength) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxLength).trim()}...`;
}

export function formatPostDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}
