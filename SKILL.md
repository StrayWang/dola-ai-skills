---
name: dolacreator
description: "Generate AI images, portrait edits, commercial packshots, and 5s/10s short videos using the independent DolaCreator API (dolacreator.com). Covers pre-flight credit quotes, idempotent task submission, polling, and model selection."
user-invokable: true
---

# DolaCreator AI Image & Video Skill

Use this skill when generating or editing images and short videos via the **DolaCreator** REST API (`https://dolacreator.com`).

## Authentication

Require `DOLACREATOR_API_KEY` (starts with `sk_dola_`, created at `https://dolacreator.com/studio/api-keys`).
Pass as `Authorization: Bearer $DOLACREATOR_API_KEY`. Never hardcode or log API keys.

## Standard 3-Step Workflow

1. **Pre-Flight Quote (`POST /api/generate/quote`)**:
   - Always quote upfront before charging credits, especially for 10s 1080p videos (300–400 credits) or 2-photo composite videos (250–350 credits).
2. **Submit Idempotent Job (`POST /api/generate/create`)**:
   - Always pass a unique `clientRequestId` (e.g. `req_<uuid>`) so retries never double-deduct credits.
   - `mode`: `0` (Image), `1` (Video), `2` (Edit photo).
   - `modelId`: `nano-banana` | `gpt-image` | `seedream` (image/edit); `veo` | `seedance` | `kling` (video).
   - `aspectRatio`: `9:16` | `16:9` | `4:5` | `1:1` | `3:4` | `4:3`.
   - `resolutionOrDuration`: `1K` | `2K` | `4K` (image/edit) or `5 sec` | `10 sec` (video).
3. **Poll Status (`GET /api/generate/status?messageId=<id>`)**:
   - Poll every 3–5 seconds until `status` is `completed` or `failed`.
   - Failed tasks refund deducted credits automatically.

## Prompt Guidelines

- For product shots and video ads, state `"keep bottle, cap, and label stationary and readable; reserve clean empty space in the top third; no added text"`.
- For portraits and two-photo hug videos, specify `"preserve exact facial features, skin texture, and natural proportions"`.
- Limit 5-second video prompts to one subject, one camera move, and one subtle action.

## Links

- Docs Hub: https://dolacreator.com/docs
- API Reference: https://dolacreator.com/docs/api
- MCP Setup: https://dolacreator.com/dola-ai-mcp
- Pricing: https://dolacreator.com/pricing
