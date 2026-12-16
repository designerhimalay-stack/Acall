/**
 * Blog data for /blogs, /blogs/category/* and /blogs/[slug], read from the AptaCall API at
 * build time:
 *   GET /api/public/blogs             -> list, "top" picks, categories
 *   GET /api/public/blog-categories   -> active categories
 *   GET /api/public/blogs/:slug       -> one post with contentHtml
 *
 * API posts replace the static copy for the same slug and new API posts are added. Static
 * articles that the API doesn't have (the guides linked from /for/* and /compare/*) keep
 * their pages. If the API can't be reached the whole blog falls back to src/data.
 * Only posts in an active category are published.
 */
import { brand } from "@/data/brand";
import {
  blogCategories as staticCategories,
  blogPosts as staticPosts,
  topReads as staticTopReads,
  type BlogCategory,
  type BlogPost,
} from "@/data/blogs";
import { fullBlogArticles as staticArticles, type BlogArticleSection, type FullBlogArticle } from "@/data/blog-details";
import { apiGet } from "@/lib/aptacall-api";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const name = brand.name;

interface ApiCategory {
  slug: string;
  label: string;
  description?: string | null;
  sortOrder?: number;
  isActive?: boolean;
}
interface ApiPostSummary {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  coverImageUrl?: string | null;
  category: string;
  isFeatured?: boolean;
  publishedAt: string;
  authorName?: string | null;
  readMinutes?: number | null;
}
interface ApiPostDetail extends ApiPostSummary {
  metaDescription?: string | null;
  contentHtml?: string | null;
}

export interface BlogData {
  live: boolean;
  categories: BlogCategory[];
  /** Posts on the index and category pages, newest first. */
  posts: BlogPost[];
  /** Every article page to build (API posts + static-only guides). */
  articles: FullBlogArticle[];
  topReads: { num: string; title: string; meta: string; slug: string }[];
}

/* ------------------------------------------------------------- HTML -> text */

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s: string) =>
  s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const code = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
const rebrand = (s: string) => s.replace(/AptaBook/g, name);
const clean = (s: string) =>
  rebrand(decode(s.replace(/<[^>]+>/g, "")))
    .replace(/[​‌‍﻿]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();

/** Turn the CMS's contentHtml into heading / paragraphs / bullets sections. */
export function htmlToSections(html: string): BlogArticleSection[] {
  const sections: BlogArticleSection[] = [];
  let cur: BlogArticleSection = { heading: "", paragraphs: [] };
  const flush = () => {
    if (cur.heading || cur.paragraphs.length || cur.bullets?.length) sections.push(cur);
  };
  const heading = (h: string) => {
    flush();
    cur = { heading: h, paragraphs: [] };
  };
  const bullet = (b: string) => (cur.bullets ??= []).push(b);

  const blocks = html.match(/<(h[1-6]|p|ul|ol|blockquote)\b[^>]*>[\s\S]*?<\/\1>/gi) ?? [];
  for (const block of blocks) {
    const tag = block.match(/^<(\w+)/)![1].toLowerCase();
    if (/^h[1-6]$/.test(tag)) {
      const h = clean(block);
      if (h) heading(h);
      continue;
    }
    if (tag === "ul" || tag === "ol") {
      for (const li of block.match(/<li\b[^>]*>[\s\S]*?<\/li>/gi) ?? []) {
        const t = clean(li);
        if (t) bullet(t);
      }
      continue;
    }
    // <p>/<blockquote>: split on <br>, then read markdown-style "## " headings and "- " bullets.
    const lines = block
      .split(/<br\s*\/?>/i)
      .map(clean)
      .filter(Boolean);
    let para: string[] = [];
    const endPara = () => {
      if (para.length) cur.paragraphs.push(para.join(" "));
      para = [];
    };
    for (const line of lines) {
      const md = line.match(/^#{1,6}\s+(.*)$/);
      if (md) {
        endPara();
        heading(md[1]);
      } else if (/^[-*•]\s+/.test(line)) {
        endPara();
        bullet(line.replace(/^[-*•]\s+/, ""));
      } else para.push(line);
    }
    endPara();
  }
  flush();
  return sections;
}

/* ------------------------------------------------------------------ mapping */

const fmtDate = (iso: string, month: "short" | "long") => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-US", { month, day: "numeric", year: "numeric", timeZone: "UTC" });
};
const readTime = (m?: number | null) => `${Math.max(1, m ?? 1)} min read`;

function toCategory(c: ApiCategory): BlogCategory {
  const known = staticCategories.find((s) => s.slug === c.slug);
  const description = c.description?.trim() ? `${c.description.trim().replace(/\.$/, "")}.` : (known?.description ?? "");
  return {
    slug: c.slug,
    label: c.label,
    href: `${base}/blogs/category/${c.slug}`,
    pageTitle: `${c.label} articles | ${name}`,
    metaDescription: `${c.label} articles from ${name} on AI reception, voice agents, and appointment booking for service businesses.`,
    description,
    emptyText: known?.emptyText ?? "No published posts in this category yet.",
  };
}

function excerptOf(p: ApiPostSummary | ApiPostDetail, sections?: BlogArticleSection[]) {
  const ex = p.excerpt?.trim() || ("metaDescription" in p ? p.metaDescription?.trim() : "") || "";
  if (ex) return rebrand(decode(ex));
  const first = sections?.flatMap((s) => s.paragraphs)[0] ?? "";
  return first.length > 180 ? `${first.slice(0, 177).replace(/\s+\S*$/, "")}…` : first;
}

/* -------------------------------------------------------------------- load */

function staticData(): BlogData {
  return {
    live: false,
    categories: staticCategories,
    posts: staticPosts,
    articles: staticArticles,
    topReads: staticTopReads,
  };
}

async function load(): Promise<BlogData> {
  const [list, cats] = await Promise.all([
    apiGet<{ posts: ApiPostSummary[]; top?: ApiPostSummary[] }>("/api/public/blogs"),
    apiGet<{ categories: ApiCategory[] }>("/api/public/blog-categories"),
  ]);
  if (!list?.posts?.length || !cats?.categories?.length) {
    console.warn("[blog] API unavailable, building the blog from static data");
    return staticData();
  }

  const categories = cats.categories
    .filter((c) => c.isActive !== false)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map(toCategory);
  const catBySlug = new Map(categories.map((c) => [c.slug, c]));

  const summaries = list.posts
    .filter((p) => catBySlug.has(p.category))
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  const details = await Promise.all(
    summaries.map((s) =>
      apiGet<{ post: ApiPostDetail }>(`/api/public/blogs/${encodeURIComponent(s.slug)}`).then((r) => r?.post ?? null),
    ),
  );

  const posts: BlogPost[] = [];
  const apiArticles: FullBlogArticle[] = [];
  summaries.forEach((s, i) => {
    const d = details[i];
    const cat = catBySlug.get(s.category)!;
    const sections = d?.contentHtml ? htmlToSections(d.contentHtml) : [];
    const known = staticPosts.find((p) => p.slug === s.slug);
    const knownArticle = staticArticles.find((a) => a.slug === s.slug);
    // Keep the curated takeaways for posts we already summarised; new posts have none.
    const takeaways = known?.takeaways ?? knownArticle?.takeaways ?? [];
    const common = {
      slug: s.slug,
      category: cat.label,
      categorySlug: cat.slug,
      title: rebrand(decode(s.title)),
      excerpt: excerptOf(d ?? s, sections),
      author: s.authorName?.trim() || `${name} team`,
      readTime: readTime(d?.readMinutes ?? s.readMinutes),
      takeaways,
      coverUrl: s.coverImageUrl ?? undefined,
    };
    posts.push({
      ...common,
      featured: Boolean(s.isFeatured),
      date: fmtDate(s.publishedAt, "short"),
      href: `${base}/blogs/${s.slug}`,
    });
    // A post whose body didn't load keeps its static article if there is one.
    if (sections.length) apiArticles.push({ ...common, date: fmtDate(s.publishedAt, "long"), sections });
    else if (knownArticle) apiArticles.push(knownArticle);
  });

  const apiSlugs = new Set(apiArticles.map((a) => a.slug));
  const articles = [...apiArticles, ...staticArticles.filter((a) => !apiSlugs.has(a.slug))];

  const topSlugs = (list.top ?? []).map((t) => t.slug).filter((slug) => posts.some((p) => p.slug === slug));
  for (const p of posts) if (topSlugs.length < 3 && !topSlugs.includes(p.slug)) topSlugs.push(p.slug);
  const topReads = topSlugs.slice(0, 3).map((slug, i) => {
    const p = posts.find((x) => x.slug === slug)!;
    return { num: String(i + 1).padStart(2, "0"), title: p.title, meta: `${p.category} · ${p.readTime}`, slug };
  });

  return { live: true, categories, posts, articles, topReads };
}

let cached: Promise<BlogData> | undefined;
/** Fetched once per build and shared by every blog page. */
export function loadBlog(): Promise<BlogData> {
  return (cached ??= load());
}

