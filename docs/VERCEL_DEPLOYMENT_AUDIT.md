# Vercel deployment audit — askberkshirehomes.com

**Date:** 2026-12-16 (Pacific)

## Production (single project — correct)

| Item                   | Value                                                                            |
| ---------------------- | -------------------------------------------------------------------------------- |
| **Project**            | `askberkshirehomes-com` (`prj_FDqsnwV5fpGwmCKg5fnu8jQ4OMAi`)                     |
| **Production domains** | `www.askberkshirehomes.com` (primary), apex `askberkshirehomes.com` → 308 to www |
| **Git**                | `LetMeHelpYouREALTY/askberkshirehomes.com` — production branch **`main`**        |

## Not a duplicate of askberkshirehomes

| Project                 | Domains                     | Notes                                         |
| ----------------------- | --------------------------- | --------------------------------------------- |
| `heyberkshirehomes.com` | `www.heyberkshirehomes.com` | Sister brand / different site — keep separate |

## Why you see “double” deployments

1. **Git integration + open PR branch** — Vercel built **`main` (production)** and **`cursor/luxury-realtor-restructure-06c7` (preview)** for the same commits while that branch still existed. After merge, **delete the merged remote branch** or disable “Preview” for unused branches in Vercel → Project → Git.
2. **GitHub Actions `vercel-preview.yml`** — Runs only on **`pull_request`**, not on `main` push. It adds a **second preview deploy per PR** (CLI `vercel deploy --prebuilt`) on top of Vercel’s native PR preview. **Recommendation:** use **either** Vercel Git previews **or** the GHA workflow, not both. Simplest: disable/delete the `deploy-preview` job secrets or set workflow to `if: false` and rely on Vercel’s Git integration.
3. **Cloudflare Pages workflow** — Separate target (`heyberkshire-com` project name in workflow). Optional path; does not replace Vercel production for `askberkshirehomes.com`.

## Recommended cleanup (dashboard)

1. Vercel → **askberkshirehomes-com** → Settings → Git → confirm **Production Branch = `main`** only.
2. Remove stale branch deployments (merged `cursor/*` branches).
3. Choose one preview path: **native Vercel PR previews** (recommended) **or** GHA `Vercel Preview Deployment` workflow.
4. Ensure `VERCEL_PROJECT_ID` in GitHub secrets points to **`askberkshirehomes-com`**, not `heyberkshirehomes.com`.

## Headers / config overlap

- `vercel.json` and `next.config.js` both set security headers — Vercel merges at edge; avoid conflicting CSP between Cloudflare orange-proxy and Vercel if both are used (use **DNS-only** on Cloudflare per project rules).
