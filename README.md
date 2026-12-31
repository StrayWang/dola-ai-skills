# Dola AI Skills (`dola-ai-skills`)

Open-source **Dola AI Skills**, Agent Skill definition (`SKILL.md`), MCP configuration template, and REST API examples powered by **[DolaCreator](https://dolacreator.com)** — an independent AI image and short-video workbench.

> **Independence Notice:** DolaCreator (`dolacreator.com`) and `StrayWang/dola-ai-skills` are independently operated for creators and developers exploring Dola AI workflows. They are not affiliated with official Dola (`dola.com`). Accounts, API keys (`sk_dola_...`), credits, and billing are managed independently on DolaCreator.

---

## What Are Dola AI Skills?

**Dola AI Skills** package repeatable image, portrait editing, and 5-second/10-second AI video workflows into clean instructions and API calls that AI coding agents (Claude Code, Cursor, Windsurf, Codex) and developers can invoke reliably—without rewriting aspect ratio, framing, or label-preservation prompts from scratch.

### Included Skill Categories
- **Dola AI Video Skills:** Two-photo Hug Video (2-step composite + animation), Product Video Ads, Photo Animation, Dance Motion, Talking Photo (silent motion), and Cinematic Text-to-Video.
- **Dola AI Image & Editing Skills:** Professional Headshots, Commercial Product Photography, Couple/Family Composites, Posters & Coffee Shop Logos, Old Photo Restoration, and Background Swap.
- **Dola AI Agent & MCP Skills:** Pre-flight credit quoting, idempotent job creation (`clientRequestId`), status polling, and Claude/Cursor MCP integration.

---

## Documentation Links

- **Dola AI Skills Directory:** https://dolacreator.com/dola-ai-skills
- **Dola AI MCP Guide:** https://dolacreator.com/dola-ai-mcp
- **Dola AI API Guide:** https://dolacreator.com/dola-ai-api
- **REST API Reference:** https://dolacreator.com/docs/api
- **Studio V2 Infinite Canvas Guide:** https://dolacreator.com/docs/v2
- **Manage API Keys:** https://dolacreator.com/studio/api-keys
- **Pricing & Credits:** https://dolacreator.com/pricing

---

## Quickstart

```bash
git clone https://github.com/StrayWang/dola-ai-skills.git
cd dola-ai-skills
```

### 1. Create a DolaCreator API Key

1. Sign in at https://dolacreator.com/login
2. Open https://dolacreator.com/studio/api-keys
3. Create a Bearer API key (`sk_dola_...`) and export it locally:

```bash
export DOLACREATOR_API_KEY="sk_dola_your_api_key"
```

### 2. Install the Dola AI Skill (`SKILL.md`)

Copy [`SKILL.md`](./SKILL.md) into your agent's skills directory (for example `.agents/skills/dola-ai-skills/SKILL.md` or `.claude/skills/dola-ai-skills/SKILL.md`) so Claude Code, Cursor, or Codex can run Dola AI skills automatically.

### 3. Connect MCP (Claude Desktop / Cursor / Windsurf)

Copy [`mcp.example.json`](./mcp.example.json) into your `claude_desktop_config.json` or `.cursor/mcp.json` and replace `sk_dola_your_api_key` with your real key.

### 4. Run Node.js or Python Examples

```bash
# Node.js 18+
node examples/generate.mjs

# Python 3.9+ (pip install requests)
python examples/generate.py
```

---

## Supported Models & Credit Costs

| Model / Pipeline | Media Type | Specs | Credits | Notes |
|---|---|---|---|---|
| `nano-banana-3` | Image / Edit | 1K / 2K / 4K / 8K | 50 / 50 / 100 / 200 | Portraits, 2-photo composite & restoration |
| `gpt-image-2.6` | Image / Edit | 1K / 2K / 4K | 60 / 60 / 120 | Commercial packshots, posters & Seedream preset |
| `veo-3.1` | Video | 5s 720p / 10s 1080p | 200 / 300 | Cinematic, product video & Seedance preset |
| `grok-imagine-1.5` | Video | 5s 720p / 10s 1080p | 300 / 400 | Dynamic motion & Kling preset |
| Two-Photo Hug Video | 2-Photo Video | 5s 720p / 10s 1080p | 250 / 350 | Composite frame (50 cr) + Veo video (200/300 cr) |

Failed generations are automatically refunded to your DolaCreator balance. Generated outputs are stored privately for 28 days.

---

## Repository Structure

```text
dola-ai-skills/
├── README.md                 # Dola AI Skills overview & quickstart
├── SKILL.md                  # Installable Agent Skill (Claude Code / Cursor / Codex)
├── mcp.example.json          # MCP server configuration template
└── examples/
    ├── generate.mjs          # Node.js fetch example (quote -> create -> poll)
    └── generate.py           # Python requests example (quote -> create -> poll)
```

---

## License

MIT — Copyright © DolaCreator (`https://dolacreator.com`).
