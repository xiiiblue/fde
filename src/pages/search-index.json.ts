import type { MarkdownInstance } from 'astro';
import catalog from '../data/catalog.json';

const chapters = import.meta.glob<MarkdownInstance<Record<string, string>>>('./read/*.md', { eager: true });

export function GET() {
  const sections = catalog.pages.flatMap(({ slug, title }) => {
    const chapter = chapters['./read/' + slug + '.md'];
    if (!chapter) throw new Error('缺少手册章节文件 ' + slug);
    const headings = chapter.getHeadings().filter(h => h.depth <= 2);
    const cleanRaw = chapter.rawContent().replace(/<figure[\s\S]*?<\/figure>/g, '');
    const parts = cleanRaw.split(/^#{1,2} .+$/gm).slice(1);
    if (parts.length !== headings.length) throw new Error('手册标题数量不一致 ' + slug);
    return headings.map(({ depth, text, slug: id }, i) => ({
      chapter: title,
      title: text,
      href: import.meta.env.BASE_URL + 'read/' + slug + '/' + (depth === 1 ? '' : '#' + id),
      body: parts[i]
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[-|>#*`\s]+/g, ' ')
        .trim(),
    }));
  });
  return Response.json(sections);
}
