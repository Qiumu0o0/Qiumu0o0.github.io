import rss from '@astrojs/rss';

export async function GET(context) {
  const postModules = import.meta.glob('./posts/**/*.md', { eager: true });
  const items = Object.values(postModules)
    .filter((post) => post.frontmatter?.title && post.frontmatter?.pubDate)
    .map((post) => ({
      title: post.frontmatter.title,
      description: post.frontmatter.description || '',
      pubDate: post.frontmatter.pubDate,
      link: post.url,
    }));

  return rss({
    title: 'Astro Learner | Blog',
    description: 'My journey learning Astro',
    site: context.site,
    items,
    customData: `<language>en-us</language>`,
  });
}
