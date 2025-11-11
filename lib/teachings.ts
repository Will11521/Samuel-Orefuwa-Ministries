import { cache, type ReactNode } from "react";
import fs from "fs/promises";
import path from "path";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

const TEACHINGS_PATH = path.join(process.cwd(), "content", "teachings");

type TeachingFrontmatter = {
  title: string;
  date: string;
  tags: string[];
  summary: string;
};

export type Teaching = TeachingFrontmatter & {
  slug: string;
  content: ReactNode;
};

async function readTeaching(file: string): Promise<Teaching | null> {
  if (!file.endsWith(".mdx")) return null;
  const filePath = path.join(TEACHINGS_PATH, file);
  const raw = await fs.readFile(filePath, "utf-8");

  const { frontmatter, content } = await compileMDX<TeachingFrontmatter>({
    source: raw,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug],
      },
    },
  });

  if (!frontmatter.title || !frontmatter.date) {
    return null;
  }

  return {
    slug: file.replace(/\.mdx$/, ""),
    title: frontmatter.title,
    date: frontmatter.date,
    summary: frontmatter.summary,
    tags: frontmatter.tags ?? [],
    content,
  };
}

export const getTeachings = cache(async () => {
  const files = await fs.readdir(TEACHINGS_PATH);
  const teachings = await Promise.all(files.map((file) => readTeaching(file)));
  return teachings
    .filter((teaching): teaching is Teaching => Boolean(teaching))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
});

export const getTeachingTags = cache(async () => {
  const teachings = await getTeachings();
  const tags = new Set<string>();
  teachings.forEach((teaching) => teaching.tags.forEach((tag) => tags.add(tag)));
  return Array.from(tags).sort((a, b) => a.localeCompare(b));
});

export async function filterTeachingsByTag(tag?: string) {
  const teachings = await getTeachings();
  if (!tag) return teachings;
  return teachings.filter((teaching) => teaching.tags.includes(tag));
}
