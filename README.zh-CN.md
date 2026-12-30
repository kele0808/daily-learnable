# 今日可学

[English](README.md) · **简体中文**

**给智能体开发者的每周开源阅读清单。** 每周一，Cursor 智能体会检索 GitHub 上的智能体框架、编程工具和 MCP 服务，阅读 README 和近期提交，选出 3–5 个值得深入研究的项目。

## 从一个问题开始

每期都写明项目解决了什么问题、值得读哪段实现。可以从下面三个问题选一个开始。

- **智能体记忆与恢复** · [进程崩溃后，Kiso 如何恢复会话并避免重复调用工具？](digests/2026-12-07.md)
- **数据库沙箱** · [Argon 如何让人在合并前检查智能体对数据的修改？](digests/2026-12-14.md)
- **Text2SQL** · [SQLGlot 在哪一步解析查询中的列名？](digests/2026-12-01.md)

## 近期周报

| 月份 | 日期 | 项目 |
| --- | --- | --- |
| 2026年12月 | [2026-12-30](digests/2026-12-30.md) | 开源实现特别篇: [AgenticDataBench](https://github.com/AgenticDataBench/AgenticDataBench) · [embodied-memory-harness (HomeWiki)](https://github.com/csiro-robotics/embodied-memory-harness) · [Sympozium](https://github.com/sympozium-ai/sympozium) · [SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) |
| 2026年12月 | [2026-12-23](digests/2026-12-23.md) | 论文特别篇: [FDABench2](https://arxiv.org/html/2612.16865v1) · [Ageval](https://arxiv.org/html/2612.28044v1) · [DriCo](https://arxiv.org/html/2612.20517v1) |
| 2026年12月 | [2026-12-21](digests/2026-12-21.md) | [HyunSeob/droidpod](https://github.com/HyunSeob/droidpod) · [garagon/aguara](https://github.com/garagon/aguara) · [agenticfabriq/mnemiq](https://github.com/agenticfabriq/mnemiq) |
| 2026年12月 | [2026-12-14](digests/2026-12-14.md) | [argon-lab/argon](https://github.com/argon-lab/argon) · [tenuo-ai/tenuo](https://github.com/tenuo-ai/tenuo) · [SeraphimSerapis/tool-eval-bench](https://github.com/SeraphimSerapis/tool-eval-bench) · [srpadmanabhuni/agentest](https://github.com/srpadmanabhuni/agentest) |
| 2026年12月 | [2026-12-07](digests/2026-12-07.md) | [vincemakes/kiso](https://github.com/vincemakes/kiso) · [brig-sh/brig](https://github.com/brig-sh/brig) · [pipelab-org/pipelock](https://github.com/pipelab-org/pipelock) · [notinferred/keypaste](https://github.com/notinferred/keypaste) |

[浏览完整归档 →](digests/README.md)

## 本地运行阅读器

使用 Node.js 22 和 npm。

```bash
git clone https://github.com/kele0808/daily-learnable.git
cd daily-learnable
npm ci
npm run dev
```

打开[本地阅读器](http://127.0.0.1:3847)按日期浏览，也可以直接在 GitHub 阅读归档。

运行 `npm run digest -- --catalog` 可从已有文件重建索引。修改本页请编辑 [README 模板](src/lib/format-digest.ts)。单独运行 `npm run digest` 会搜索 GitHub 并写入自动筛选的结果，不包含每周的审阅步骤。

[MIT 许可](LICENSE)
