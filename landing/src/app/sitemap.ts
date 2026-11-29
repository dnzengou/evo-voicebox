import type { MetadataRoute } from 'next';
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://voicebox.sh';

const STATIC_PATHS: Array<{ path: string; changeFrequency: 'weekly' | 'monthly' | 'yearly'; priority: number }> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/download', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/pricing', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/cloud', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/token', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/linux-install', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.6 },
];

function listBlogPosts(): Array<{ slug: string; lastModified: Date }> {
  const dir = path.join(process.cwd(), 'src', 'posts');
  try {
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .map((file) => {
        const stat = fs.statSync(path.join(dir, file));
        return { slug: file.replace(/\.md$/, ''), lastModified: stat.mtime };
      });
  } catch {
    return [];
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = STATIC_PATHS.map(({ path: p, changeFrequency, priority }) => ({
    url: `${SITE}${p}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
  const posts = listBlogPosts().map(({ slug, lastModified }) => ({
    url: `${SITE}/blog/${slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));
  return [...base, ...posts];
}
