# DolaCreator — AI Image & Video API, MCP & Agent Skills

Official developer documentation, Agent Skill (`SKILL.md`), MCP configuration template, and REST API examples for **[DolaCreator](https://dolacreator.com)** — an independent AI image and short-video workbench.

> **Independence Notice:** DolaCreator (`dolacreator.com`) is an independent platform and is not affiliated with official Dola (`dola.com`). Accounts, API keys (`sk_dola_...`), credits, and billing are managed independently on DolaCreator.

---

## Documentation Links

- **Docs Hub:** https://dolacreator.com/docs
- **REST API Guide:** https://dolacreator.com/dola-ai-api
- **Technical API Reference:** https://dolacreator.com/docs/api
- **MCP Integration (Claude / Cursor / Windsurf):** https://dolacreator.com/dola-ai-mcp
- **AI Skills Directory:** https://dolacreator.com/dola-ai-skills
- **Studio V2 Infinite Canvas Guide:** https://dolacreator.com/docs/v2
- **Manage API Keys:** https://dolacreator.com/studio/api-keys
- **Pricing & Credits:** https://dolacreator.com/pricing

---

## Quickstart

### 1. Create an API Key

1. Sign in at https://dolacreator.com/login
2. Open https://dolacreator.com/studio/api-keys
3. Create a Bearer API key (`sk_dola_...`) and export it locally:

```bash
export DOLACREATOR_API_KEY="sk_dola_your_api_key"
```

### 2. Run a Node.js or Python Example

```bash
# Node.js 18+
node examples/generate.mjs

# Python 3.9+ (pip install requests)
python examples/generate.py
```

### 3. Connect MCP (Claude Desktop / Cursor / Windsurf)

Copy [`mcp.example.json`](./mcp.example.json) into your `claude_desktop_config.json` or `.cursor/mcp.json` and replace `sk_dola_your_api_key` with your real key.

### 4. Install as an Agent Skill

Copy [`SKILL.md`](./SKILL.md) into your agent's skills directory (e.g. `.agents/skills/dolacreator/SKILL.md` or `.claude/skills/dolacreator/SKILL.md`) so your coding assistant knows exact DolaCreator endpoints, credit quotes, and idempotency rules.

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
.
├── README.md                 # Overview & quickstart
├── SKILL.md                  # Agent Skill definition (Claude Code / Cursor / Codex)
├── mcp.example.json          # MCP server config template
└── examples/
    ├── generate.mjs          # Node.js fetch example (quote -> create -> poll)
    └── generate.py           # Python requests example (quote -> create -> poll)
```

---

## License

MIT — Copyright © DolaCreator (`https://dolacreator.com`).
