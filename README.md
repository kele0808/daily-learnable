# Daily Learnable

**English** · [简体中文](README.zh-CN.md)

**A weekly reading list for people building AI agents.** Every Monday, a Cursor agent checks GitHub repositories for agent frameworks, coding tools and MCP servers. It reads the README and recent commits, then picks 3–5 projects worth studying.

## Where to start

Each issue includes a short review in Chinese. Pick a question to see which implementation to study and why.

- **Agent memory and recovery** · [How does Kiso resume a session after a crash without repeating a tool call?](digests/2026-12-07.md)
- **Database sandboxes** · [How does Argon let you review an agent’s writes before merging them?](digests/2026-12-14.md)
- **Text2SQL** · [Where does SQLGlot resolve column names in a query?](digests/2026-12-01.md)

## Recent issues

| Month | Date | Projects |
| --- | --- | --- |
| Dec 2026 | [2026-12-14](digests/2026-12-14.md) | [argon-lab/argon](https://github.com/argon-lab/argon) · [tenuo-ai/tenuo](https://github.com/tenuo-ai/tenuo) · [SeraphimSerapis/tool-eval-bench](https://github.com/SeraphimSerapis/tool-eval-bench) · [srpadmanabhuni/agentest](https://github.com/srpadmanabhuni/agentest) |
| Dec 2026 | [2026-12-07](digests/2026-12-07.md) | [vincemakes/kiso](https://github.com/vincemakes/kiso) · [brig-sh/brig](https://github.com/brig-sh/brig) · [pipelab-org/pipelock](https://github.com/pipelab-org/pipelock) · [notinferred/keypaste](https://github.com/notinferred/keypaste) |
| Nov 2026 | [2026-11-30](digests/2026-11-30.md) | [KKKKhazix/agent-autoloop](https://github.com/KKKKhazix/agent-autoloop) · [INK-Q/agy-fast](https://github.com/INK-Q/agy-fast) · [microsoft/TokenEconomizer](https://github.com/microsoft/TokenEconomizer) · [gogoymh/auto-ontology-mcp](https://github.com/gogoymh/auto-ontology-mcp) |

[Browse the full archive →](digests/README.md)

## Run the reader locally

Use Node.js 22 and npm.

```bash
git clone https://github.com/kele0808/daily-learnable.git
cd daily-learnable
npm ci
npm run dev
```

Open [the reader](http://127.0.0.1:3847) to browse by date. The archive is also readable directly on GitHub.

To refresh the indexes from existing files, run `npm run digest -- --catalog`. Edit the [README template](src/lib/format-digest.ts) to change this page. The optional `npm run digest` command searches GitHub and writes an automated selection without the weekly review.

[MIT license](LICENSE)
