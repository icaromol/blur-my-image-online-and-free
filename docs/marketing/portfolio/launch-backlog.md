# Launch backlog: tools beyond Blur My Image

Written 2026-11-29 for BLU-317 (parent BLU-313). English. Source: [demand-research.md](demand-research.md) (30 ranked tools) and [seo-and-auction.md](seo-and-auction.md) (SERP, CPC estimates, 90-day plan). Nothing here is published, bought or decided. Every purchase and every post is Ícaro's call ([D-016](../../product/decisions.md)).

## How to read this

- **30 items, none cut.** Every tool from the demand research has an ID. Order is the recommended launch order, not a ranking of worth. Later rows are later, not dropped.

- **Order.** LB-001 to LB-005 are the demand research's recommended first five. LB-006 to LB-011 are its "cheap and close behind" group. LB-012 to LB-030 follow the demand table order. The SEO file ranks differently (HEIC to JPG first by search value, then remove background); build order is Ícaro's call (Q1 below).

- **Status** is one of Idea, Researched, Spec, Building, Launch-ready, Launched. Everything is Idea or Researched. No spec exists and nothing is built. "Researched" means the SEO file has a SERP read for it; "Idea" means only autocomplete or the demand table.

- **Evidence is thin.** No search volumes except Semrush public-page estimates the SEO file marks low confidence. No CPC for most. Reddit, HN, Trends and AlternativeTo were not reachable in either research run. Keywords marked "autocomplete" show a phrase is typed, not how often. Keep that in mind before spending any time on a low row.

- **Open source.** Blur My Image's repo is public today (D-016 notes) and Shotmask's repo is public (MIT, per demand-research). No repo exists for any tool below. Do not call any of them open source until its repo is public; the playbook checks this on launch day.

- **Domain.** All rows depend on a domain decision by Ícaro. Default: none bought; use `*.vercel.app`.

- **Persona.** P1 to P3 and A1 come from [audience.md](../audience.md). "P4" does not exist yet; the SEO file asks the strategist to write or reject it.

## Launch checklist (ticked per item)

- **C1** Repo public (check today)
- **C2** README ready
- **C3** Claims verified (Network tab)
- **C4** Licence checked
- **C5** Page live, SEO basics
- **C6** Keywords from Search Console
- **C7** Domain decided by Ícaro
- **C8** Drafts approved by Ícaro
- **C9** Directories submitted
- **C10** Community posts made
- **C11** Metrics sheet filled (day 7, 30)
- **C12** Post-mortem rule checked

All boxes start empty. A box is ticked only with a link or a command result next to it in the item's row in the metrics sheet (see the playbook).

## Backlog

| ID | Tool | Promise | Persona | Status | Dependencies | Target keywords | Checklist C1-C12 | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LB-001 | Remove background | Remove a background. Nothing leaves your device. | P4 hypothesis (small seller); persona not written | Researched | Build: segmentation model, 40-100 MB first download. Brand: shared system. Domain: Ícaro. MCP: later. Licence check first | remove background from image; free background remover no sign up; background remover no upload (unmeasured) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Largest demand; model licence unverified; SEO priority 2 |
| LB-002 | Image metadata (EXIF) remover | Strip photo metadata, and see what was inside first. Lossless. | A1, P1, P2 | Researched | Build: no model, cheap. Brand fit strongest. Domain: Ícaro. MCP: yes. Lossless claim must be tested on real files | remove exif data; exif remover online; remove metadata from image | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | SEO priority 4, brand fit 1; demand unmeasured |
| LB-003 | Compress to a target size (image first, then PDF) | Make it under 1 MB. In your browser. | P2, P1 | Researched | Build: encoder per format. Domain: Ícaro. MCP: yes | compress image to 1mb; to 100 kb (autocomplete) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Head term lost; target-size long tail open |
| LB-004 | Background blur | Blur the background of a photo, in your browser. | Segment 6 creators (not v1) | Researched | Build: reuses blur engine and LB-001 model. Decision: new site or mode of Blur My Image (SEO file recommends the mode) | blur background; blur background photo online free no watermark | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | If it becomes a mode, this row is launched as a Blur My Image page, not a new site |
| LB-005 | HEIC to JPG | Convert iPhone photos to JPG. No upload. | P2, P3 | Researched | Build: WASM HEIC decode, slow on old phones. Domain: Ícaro. MCP: yes. DevTools network check before any claim | heic to jpg (~246k/mo, Semrush est.); convert heic to jpg; heic to jpg free | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | SEO priority 1; CPC est. $0.47-0.65; upload-heavy SERP |
| LB-006 | Static QR generator (never expires) | A QR code that never expires. Nothing is stored. | P2, devs | Researched | Build: trivial, client-side. Domain: Ícaro. MCP: yes | qr code generator free no expiration | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Scores 33/35 but a commodity; cheap fast second wave |
| LB-007 | Straighten | Level a crooked photo. | P2 | Researched | Build: no model. Pairs with LB-008. Domain: Ícaro | straighten image online (unmeasured) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Light competition, small demand |
| LB-008 | Perspective correction | Fix a skewed document photo. | P2, P1 | Researched | Build: no model. One domain controls much of the SERP | perspective correction online (unmeasured) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Ship as pair with LB-007 if Ícaro agrees |
| LB-009 | Cron expression explainer | Paste a cron line, read it in plain words. | Developers | Idea | Build: small. Domain: Ícaro. MCP: yes | cron expression explainer; cron generator (autocomplete) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Evidence is autocomplete only |
| LB-010 | JWT decoder (offline) | Decode a token without sending it anywhere. | Developers | Idea | Build: small. Domain: Ícaro. MCP: local only; a remote MCP would receive the token, so do not offer one | jwt decoder offline (autocomplete) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Never claim safe for production tokens without a network check |
| LB-011 | Color contrast checker | Check WCAG contrast for two colours. | Designers, devs | Idea | Build: small. Domain: Ícaro | color contrast checker; wcag (autocomplete) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Image variant seen in autocomplete only |
| LB-012 | PDF metadata remover | Strip PDF metadata. No upload. | A1, P1 | Idea | Build: PDF lib client-side. Same promise as LB-002 | metadata remover pdf; exif remover pdf (autocomplete) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Could launch as a second page of LB-002; kept separate so none is cut |
| LB-013 | Compress video to a size (Discord 10/25 MB) | Fit a video under 10 MB. In your browser. | Gamers, P2 | Idea | Build: WebCodecs fast path, mobile and codec risk. Domain: Ícaro | compress video for discord; to 10mb (autocomplete) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | ffmpeg.wasm is slow; WebCodecs preferred |
| LB-014 | OCR image to text | Copy the text out of an image. | P1, students | Idea | Build: Tesseract WASM, language packs add size. Domain: Ícaro. MCP: yes | ocr image to text free | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Not in SEO per-tool pass |
| LB-015 | Object removal | Erase an object from a photo. | P2 | Researched | Build: LaMa-class model, heavy. Licence check. Domain: Ícaro | remove object from photo online free no sign up | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Crowded SERP; SEO priority 5 |
| LB-016 | Upscale | Enlarge a photo with a local model. | Persona gap (P3 or new) | Researched | Build: heavy model, mobile memory. Licence check. Domain: Ícaro | ai image upscaler (~215k/mo est.); image upscaler (~240k/mo est.) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Highest CPC est. $1.22-1.57; local claim already common |
| LB-017 | Minimal timer / pomodoro | A quiet timer. Black and white. | Students, devs | Idea | Build: trivial. Domain: Ícaro. MCP: low value | timer online; pomodoro aesthetic (autocomplete) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Design-led; fits the line |
| LB-018 | PDF merge / split | Merge or split PDFs. No upload. | P1, P2 | Idea | Build: PDF lib. Only if quality is clearly better than the clones | merge pdf; split pdf | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Crowded; Stirling-PDF owns open source |
| LB-019 | Sign PDF (no account) | Sign a PDF without an account. | P2 | Idea | Build: moderate. Keep claims narrow (legal weight of a signature) | sign pdf online free no account | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Risk 3/5 |
| LB-020 | Video to GIF | Turn a clip into a GIF. No watermark. | P2, creators | Idea | Build: WebCodecs or ffmpeg.wasm | video to gif online | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | ezgif owns it |
| LB-021 | Audio trim | Cut an audio clip. | P2, creators | Idea | Build: Web Audio API | trim audio online | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Browser trimmers already rank |
| LB-022 | Remove audio from video | Mute a video file. | P2 | Idea | Build: remux, no re-encode | remove audio from video online | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Watermark complaints visible in autocomplete |
| LB-023 | Zip extract online | Open a zip in the browser. | P2 | Idea | Build: small | zip extract online | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Odd but real |
| LB-024 | Batch watermark | Add a watermark to many photos. | Photographers | Idea | Build: moderate | add watermark to photo batch | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Local tools already crowded |
| LB-025 | Film grain | Add grain to a photo. | Designers | Idea | Build: shader, cheapest | add grain to photo | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Lowest SEO yield |
| LB-026 | Color picker + palette | Pick colours from an image. | Designers | Idea | Build: one page, not two | color picker from image | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Many equivalents |
| LB-027 | Image to SVG | Trace a bitmap to SVG. | Designers | Idea | Build: local trace below leader quality | image to svg | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Quality bar |
| LB-028 | Speech to text / text to speech | Transcribe or read aloud, on device. | P1, accessibility | Idea | Build: heavy models. Licence check | speech to text free; text to speech unlimited (autocomplete) | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Risk 2/5 |
| LB-029 | Denoise / AI sharpen | Clean up a noisy photo. | P2 | Idea | Build: model-bound. Licence check | denoise image online | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Model-bound |
| LB-030 | Pixel art / halftone / duotone / curves | Stylise a photo with one filter. | Designers | Idea | Build: shared shader engine, cheap | photo to pixel art online | ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ ☐ | Small audiences; 4 filters, kept as one row; split into four at Spec |

## Dependencies that apply to every row

- **Brand:** the shared black-and-white system from [demand-research.md section 6](demand-research.md). One job per page, a link to the public repo, a statement of any model download.
- **MCP:** each tool may get an agent-callable entry later. A remote MCP receives the file, so its privacy text differs from the web page ([spec](../../product/specs/mcp-for-agents.md)). No registry listing before that text exists.
- **Licences:** background removal, object removal, upscale, denoise and speech need a model licence check by Dev Quality before any build. Default: no model ships unchecked.
- **Names:** no "Photoshop", "Adobe", "iLovePDF" or "Canva" in names or domains.

## What Ícaro must decide (each with a recommendation and a default)

1. **Build order: SEO order or demand order?** Recommendation: demand order above (LB-001 to LB-005 first), because it matches the family promise and the existing audience. Default: the order in this file.
2. **Family domain or one domain per tool?** Recommendation: one family domain, one URL per tool. Default: no purchase; `vercel.app`.
3. **Background blur: new site or a Blur My Image mode?** Recommendation: the mode (SEO file). Default: mode; LB-004 launches as a Blur My Image page.
4. **Persona P4 for remove background, upscale, grain.** Recommendation: strategist writes one before any page brief. Default: none; those briefs wait.
5. **Keyword Planner export.** Recommendation: yes, free account, no ad spend. Default: no; rely on autocomplete and Search Console after launch.
6. **Non-image tools after the first five?** Recommendation: yes, as cheap pages. Default: image first; the rest stay ordered, not cut.
