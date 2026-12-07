import { getCollection, getEntry } from 'astro:content';

export async function getSite() {
  const entry = await getEntry('site', 'main');
  if (!entry) throw new Error('Missing site settings: src/content/site.json (id "main")');
  return entry.data;
}

export async function getPage(id: 'home' | 'work' | 'about' | 'contact') {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`Missing page content: src/content/pages/${id}.md`);
  return entry;
}

/** Published projects, sorted by `order`, then newest first. */
export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export const pad = (n: number) => String(n).padStart(2, '0');
