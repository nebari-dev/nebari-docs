import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import howNebariWorks from './components/diagrams/how-nebari-works.svg?raw';

/** Frontmatter can't import files, so the homepage hero names its diagram with this marker. */
const HERO_MARKER = '<!-- how-nebari-works -->';

type Sidebar = App.Locals['starlightRoute']['sidebar'];
type Entry = Sidebar[number];
type Link = Extract<Entry, { type: 'link' }>;

/** Top-level sidebar group shown for each URL section. Must match the labels in astro.config.mjs. */
const SECTIONS: Record<string, string> = {
  docs: 'Nebari',
  community: 'Community',
};

function links(entries: Sidebar): Link[] {
  return entries.flatMap((entry) => (entry.type === 'link' ? [entry] : links(entry.entries)));
}

/**
 * The site has two independent documentation sets (current docs, community
 * guidelines), mirroring the old Docusaurus multi-instance setup. Starlight has
 * one sidebar, so it is configured as two top-level groups and this middleware
 * narrows it to the group for the current section. Nebari Classic is a separate
 * site (classic.nebari.dev) with its own sidebar, so it doesn't use this.
 * Prev/next pagination is recomputed so it never crosses a section boundary.
 */
export const onRequest = defineRouteMiddleware(async (context, next) => {
  const route = context.locals.starlightRoute;
  const image = route.entry.data.hero?.image;
  if (image && 'html' in image && image.html.trim() === HERO_MARKER) image.html = howNebariWorks;
  const section = route.id.split('/')[0];
  // Blog pages use the full width, with no sidebar, like most blogs. The theme builds the
  // breadcrumb from the sidebar, so swap starlight-blog's sidebar for "Blog > current page".
  // starlight-blog's middleware sets its sidebar after this one runs, so wait for it first.
  if (section === 'blog') {
    await next();
    route.hasSidebar = false;
    // The /blog/ index is its own breadcrumb root, so it gets none.
    const current = links(route.sidebar).find((link) => link.isCurrent && link.href !== '/blog/');
    const blogLink: Link = { type: 'link', label: 'Blog', href: '/blog/', isCurrent: false, badge: undefined, attrs: {} };
    route.sidebar = current ? [{ type: 'group', label: 'Blog', entries: [blogLink, current], collapsed: false, badge: undefined }] : [];
    route.pagination = { prev: undefined, next: undefined };
    return;
  }
  const label = SECTIONS[section];
  if (!label) return;
  const group = route.sidebar.find((entry) => entry.type === 'group' && entry.label === label);
  if (!group || group.type !== 'group') return;
  route.sidebar = group.entries;
  const flat = links(route.sidebar);
  const index = flat.findIndex((link) => link.isCurrent);
  route.pagination = {
    prev: index > 0 ? flat[index - 1] : undefined,
    next: index >= 0 && index < flat.length - 1 ? flat[index + 1] : undefined,
  };
});
