---
name: dola-ai-skills
description: "Dola AI Skills for generating AI images, studio headshots, commercial product packshots, posters, and 5s/10s short videos via the independent DolaCreator API (dolacreator.com). Covers pre-flight credit quotes, idempotent submission, status polling, and prompt recipes."
user-invokable: true
---

# Dola AI Skills (`dola-ai-skills`)

Use these **Dola AI skills** when generating or editing images, portraits, posters, and short videos through the independent **DolaCreator** API (`https://dolacreator.com`).

## Authentication

Require `DOLACREATOR_API_KEY` (starts with `sk_dola_`, created at `https://dolacreator.com/studio/api-keys`).
Send as `Authorization: Bearer $DOLACREATOR_API_KEY`. Never hardcode or print keys.

## Standard 3-Step Workflow

1. **Pre-Flight Credit Quote (`POST /api/generate/quote`)**:
   - Quote exact credit cost before submitting—especially for 10s 1080p videos (300–400 credits) or two-photo composite videos (250–350 credits).
2. **Submit Idempotent Job (`POST /api/generate/create`)**:
   - Always pass a unique `clientRequestId` (e.g. `req_<uuid>`) so retries never double-deduct credits.
   - `mode`: `0` (Image), `1` (Video), `2` (Edit photo).
   - `modelId`: `nano-banana` | `gpt-image` | `seedream` (image/edit); `veo` | `seedance` | `kling` (video).
   - `aspectRatio`: `9:16` | `16:9` | `4:5` | `1:1` | `3:4` | `4:3`.
   - `resolutionOrDuration`: `1K` | `2K` | `4K` (image/edit) or `5 sec` | `10 sec` (video).
3. **Poll Status (`GET /api/generate/status?messageId=<id>`)**:
   - Poll every 3–5 seconds until `status` is `completed` or `failed`.
   - Failed tasks refund deducted credits automatically.

## Core Dola AI Skill Prompt Recipes

- **Product Video & Packshots:** Keep bottle, cap, and label stationary and readable; animate only lighting, shadow, or background prop; reserve clean negative space in the top third (`no added text`).
- **Two-Photo Hug Video & Portraits:** Preserve exact facial features, skin texture, and natural proportions across both subjects; avoid rapid head turns.
- **Posters & Branding (e.g. coffee shop logo, fitness poster):** Specify clean layout geometry and reserve typography safe zones rather than baking long text strings into AI pixels.
- **5-Second Video Rule:** Limit every 5-second shot to one subject, one camera move, and one subtle action.

## Official Links

- GitHub: https://github.com/StrayWang/dola-ai-skills
- Dola AI Skills Directory: https://dolacreator.com/dola-ai-skills
- Dola AI MCP Guide: https://dolacreator.com/dola-ai-mcp
- REST API Reference: https://dolacreator.com/docs/api
- Pricing: https://dolacreator.com/pricing
