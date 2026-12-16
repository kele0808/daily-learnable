import { focusLabel } from "@/lib/curate";
import { formatChineseDate } from "@/lib/dates";
import type { DigestPick, DigestResult } from "@/lib/types";

export type DigestDaySummary = {
  date: string;
  count: number;
  picks: Pick<DigestPick, "fullName" | "url">[];
};

const MONTH_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function monthLabel(date: string, locale: "zh" | "en" = "zh"): string {
  const [year, month] = date.split("-");
  const monthIndex = Number(month) - 1;
  if (locale === "en") return `${MONTH_EN[monthIndex]} ${year}`;
  return `${year}年${Number(month)}月`;
}

export function languageSwitcher(current: "en" | "zh"): string {
  if (current === "en") {
    return "**English** · [简体中文](README.zh-CN.md)";
  }
  return "[English](README.md) · **简体中文**";
}

export function digestToMarkdown(digest: DigestResult): string {
  const lines = [
    `# 今日可学 · ${formatChineseDate(digest.date)}`,
    "",
    `选出 **${digest.count}** 个。优先高 star，同时要和 Agent 相关、近期仍在更新。`,
    "",
  ];

  digest.picks.forEach((pick, index) => {
    const tags = [
      focusLabel(pick.focus),
      pick.language,
      ...pick.topics.slice(0, 3),
    ].filter(Boolean);

    lines.push(`## ${index + 1}. [${pick.fullName}](${pick.url})`);
    lines.push("");
    lines.push(pick.description);
    lines.push("");
    lines.push(`**为什么看：** ${pick.reason}`);
    lines.push("");
    lines.push(`${tags.join(" · ")} · star ${pick.stars}`);
    lines.push("");
  });

  if (digest.picks.length === 0) {
    lines.push("这一天没有筛出可写进仓库的项目。");
    lines.push("");
  }

  return lines.join("\n");
}

export function catalogTable(
  days: DigestDaySummary[],
  linkPrefix: string,
  locale: "zh" | "en" = "zh",
): string {
  const header =
    locale === "en"
      ? "| Month | Date | Projects |\n| --- | --- | --- |"
      : "| 月份 | 日期 | 项目 |\n| --- | --- | --- |";
  const empty = locale === "en" ? "| — | — | No digests yet |" : "| — | — | 还没有日报 |";

  const rows = days
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((day) => {
      const projects =
        day.picks.length > 0
          ? day.picks
              .map((pick) => `[${pick.fullName}](${pick.url})`)
              .join(" · ")
          : "—";
      return `| ${monthLabel(day.date, locale)} | [${day.date}](${linkPrefix}${day.date}.md) | ${projects} |`;
    })
    .join("\n");

  return [header, rows || empty].join("\n");
}

export function digestIndexMarkdown(
  days: DigestDaySummary[],
  options: { linkPrefix: string; title: string; intro: string },
): string {
  return [
    `# ${options.title}`,
    "",
    options.intro,
    "",
    catalogTable(days, options.linkPrefix, "zh"),
    "",
  ].join("\n");
}

export function rootReadmeMarkdown(days: DigestDaySummary[], locale: "en" | "zh"): string {
  const en = locale === "en";
  const recent = [...days].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return [
    en ? "# Daily Learnable" : "# 今日可学",
    "",
    languageSwitcher(locale),
    "",
    en
      ? "**A weekly reading list for people building AI agents.** Every Monday, a Cursor agent checks GitHub repositories for agent frameworks, coding tools and MCP servers. It reads the README and recent commits, then picks 3–5 projects worth studying."
      : "**给智能体开发者的每周开源阅读清单。** 每周一，Cursor 智能体会检索 GitHub 上的智能体框架、编程工具和 MCP 服务，阅读 README 和近期提交，选出 3–5 个值得深入研究的项目。",
    "",
    en ? "## Where to start" : "## 从一个问题开始",
    "",
    en
      ? "Each issue includes a short review in Chinese. Pick a question to see which implementation to study and why."
      : "每期都写明项目解决了什么问题、值得读哪段实现。可以从下面三个问题选一个开始。",
    "",
    ...(en
      ? [
          "- **Agent memory and recovery** · [How does Kiso resume a session after a crash without repeating a tool call?](digests/2026-12-07.md)",
          "- **Database sandboxes** · [How does Argon let you review an agent’s writes before merging them?](digests/2026-12-14.md)",
          "- **Text2SQL** · [Where does SQLGlot resolve column names in a query?](digests/2026-12-01.md)",
        ]
      : [
          "- **智能体记忆与恢复** · [进程崩溃后，Kiso 如何恢复会话并避免重复调用工具？](digests/2026-12-07.md)",
          "- **数据库沙箱** · [Argon 如何让人在合并前检查智能体对数据的修改？](digests/2026-12-14.md)",
          "- **Text2SQL** · [SQLGlot 在哪一步解析查询中的列名？](digests/2026-12-01.md)",
        ]),
    "",
    en ? "## Recent issues" : "## 近期周报",
    "",
    catalogTable(recent, "digests/", locale),
    "",
    en ? "[Browse the full archive →](digests/README.md)" : "[浏览完整归档 →](digests/README.md)",
    "",
    en ? "## Run the reader locally" : "## 本地运行阅读器",
    "",
    en ? "Use Node.js 22 and npm." : "使用 Node.js 22 和 npm。",
    "",
    "```bash",
    "git clone https://github.com/kele0808/daily-learnable.git",
    "cd daily-learnable",
    "npm ci",
    "npm run dev",
    "```",
    "",
    en
      ? "Open [the reader](http://127.0.0.1:3847) to browse by date. The archive is also readable directly on GitHub."
      : "打开[本地阅读器](http://127.0.0.1:3847)按日期浏览，也可以直接在 GitHub 阅读归档。",
    "",
    en
      ? "To refresh the indexes from existing files, run `npm run digest -- --catalog`. Edit the [README template](src/lib/format-digest.ts) to change this page. The optional `npm run digest` command searches GitHub and writes an automated selection without the weekly review."
      : "运行 `npm run digest -- --catalog` 可从已有文件重建索引。修改本页请编辑 [README 模板](src/lib/format-digest.ts)。单独运行 `npm run digest` 会搜索 GitHub 并写入自动筛选的结果，不包含每周的审阅步骤。",
    "",
    en ? "[MIT license](LICENSE)" : "[MIT 许可](LICENSE)",
    "",
  ].join("\n");
}
