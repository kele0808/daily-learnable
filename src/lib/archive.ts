import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  digestIndexMarkdown,
  digestToMarkdown,
  rootReadmeMarkdown,
  type DigestDaySummary,
} from "@/lib/format-digest";
import type { DigestResult } from "@/lib/types";

export const DIGESTS_DIR = path.join(process.cwd(), "digests");
const ROOT_README_EN = path.join(process.cwd(), "README.md");
const ROOT_README_ZH = path.join(process.cwd(), "README.zh-CN.md");

export async function readArchivedDigest(date: string): Promise<DigestResult | null> {
  try {
    const raw = await readFile(path.join(DIGESTS_DIR, `${date}.json`), "utf8");
    const parsed = JSON.parse(raw) as DigestResult;
    if (!parsed || parsed.date !== date || !Array.isArray(parsed.picks)) return null;
    return { ...parsed, source: "archive", warnings: [] };
  } catch {
    return null;
  }
}

export async function listArchivedDays(): Promise<DigestDaySummary[]> {
  let names: string[] = [];
  try {
    names = await readdir(DIGESTS_DIR);
  } catch {
    return [];
  }

  const days: DigestDaySummary[] = [];
  for (const name of names) {
    if (!name.endsWith(".json")) continue;
    const date = name.slice(0, -5);
    const digest = await readArchivedDigest(date);
    if (digest) {
      days.push({
        date,
        count: digest.count,
        picks: digest.picks.map((pick) => ({
          fullName: pick.fullName,
          url: pick.url,
        })),
      });
    }
  }
  return days.sort((a, b) => b.date.localeCompare(a.date));
}

export async function writeDigestArchive(digest: DigestResult): Promise<{
  jsonPath: string;
  markdownPath: string;
}> {
  await mkdir(DIGESTS_DIR, { recursive: true });
  const jsonPath = path.join(DIGESTS_DIR, `${digest.date}.json`);
  const markdownPath = path.join(DIGESTS_DIR, `${digest.date}.md`);
  const archived: DigestResult = { ...digest, source: "archive", warnings: [] };

  await writeFile(jsonPath, `${JSON.stringify(archived, null, 2)}\n`, "utf8");
  await writeFile(markdownPath, digestToMarkdown(archived), "utf8");
  await writeCatalogReadmes();

  return { jsonPath, markdownPath };
}

export async function writeCatalogReadmes(): Promise<void> {
  const days = await listArchivedDays();
  // Some special editions were published as Markdown only.
  const indexed = new Set(days.map((day) => `${day.date}.md`));
  const extras = (await readdir(DIGESTS_DIR))
    .filter((name) => /^\d{4}-\d{2}-\d{2}\.md$/.test(name) && !indexed.has(name))
    .sort()
    .reverse()
    .map((name) => `[${name.slice(0, -3)}](./${name})`);
  await writeFile(
    path.join(DIGESTS_DIR, "README.md"),
    digestIndexMarkdown(days, {
      linkPrefix: "./",
      title: "周报归档",
      intro: [
        "点击日期查看本期推荐和阅读建议。",
        ...(extras.length ? [`特别篇 · ${extras.join(" · ")}`] : []),
      ].join("\n\n"),
    }),
    "utf8",
  );
  await writeFile(ROOT_README_EN, rootReadmeMarkdown(days, "en"), "utf8");
  await writeFile(ROOT_README_ZH, rootReadmeMarkdown(days, "zh"), "utf8");
}
