# Demand research: what people search for that a family of free open-source tools can offer

Researched 2026-11-29 for BLU-315 (parent BLU-313). English. Direction: one family of tools that share Blur My Image's line (minimal, black and white, one job, very fast, no upload, no account, open source). Nothing here is published, bought or decided; every purchase and launch is Ícaro's call ([D-016](../../product/decisions.md)).

## What this adds, and what it does not redo

- Builds on [`.local/tool-sites/feature-map.md`](../../../.local/tool-sites/feature-map.md) (git-ignored; 59 image features, ranked top 10, clusters, risks). The 10 are re-checked in section 4, not redone.
- Builds on [audience.md](../audience.md), [channels.md](../channels.md) and [mcp-for-agents.md](../../product/specs/mcp-for-agents.md) (the family needs one architecture; nothing is implemented).
- **New here:** autocomplete for 40 non-image phrases, supply-side evidence for PDF, dev, QR, video and audio tools, a 30-row ranked list that mixes image and non-image tools, a first-5 recommendation, family positioning, open questions.

## Evidence quality (read this first)

- **No search volumes, no CPC.** I had no Google Ads, Semrush or Trends access. "Auction" evidence is therefore qualitative: how many look-alikes exist, who owns the head terms, which sites paywall. Real keyword cost needs Google Ads Keyword Planner (free with an account; Ícaro's account, so a question below).
- **Autocomplete = a phrase is typed, not how often.** Pulled 2026-11-29 from `suggestqueries.google.com` (client=firefox, hl=en). Locale may be Brazilian; a few results came back in Portuguese ("gratis", "grátis").
- **Supply-side claims come from search snippets and vendor blogs** (dev.to posts by the tool makers, vendor comparison pages). They are self-descriptions. I opened no competitor page.
- Google Trends, Reddit, HN, Stack Exchange and AlternativeTo were **not reachable** in this run (search returned none of them; no direct fetch done). Those sources are listed as a gap, not as checked.
- Star counts: Stirling-PDF is about 90k per [Star History](https://www.star-history.com/stirling-tools/stirling-pdf) and an [Aug 2026 analysis](https://ideaproof.io/open-source/project/stirling-pdf); aggregators disagree, so treat as approximate.

## 1. Where demand is visible (autocomplete, 2026-11-29)

Command: `curl -G https://suggestqueries.google.com/complete/search --data-urlencode "q=<phrase> " -d client=firefox -d hl=en`. Suffixes shown.

| Phrase | What people add | Reading |
| --- | --- | --- |
| merge pdf / compress pdf / split pdf / sign pdf | online, free, "i love pdf", adobe, "to 1mb", "online free no account" (sign) | Head terms owned by iLovePDF and Adobe. "no account" and size targets are the long tail. |
| pdf to jpg | converter, free, high quality, "100 kb" | Size-target intent again. |
| json formatter | online, chrome extension, vscode, beautify | Many dev surfaces; extension intent splits the query. |
| base64 decode / url encode / jwt decoder | online, offline, cli, image, to file | "offline" appears for JWT: privacy-aware dev intent. |
| regex tester / diff checker / cron expression | online, language names / generator, translator, validator | Crowded by regex101-class sites. Cron has a clear "explain it" job. |
| qr code generator | free, "free no expiration", gratuito, pix | "no expiration" is a visible fear (see section 2). |
| password generator / uuid generator | free, random, v4, v7 | Commodity; v7 is a fresh dev term. |
| mp4 to mp3 / compress video / trim audio / video to gif | online, "for discord", "to 20mb", "to 10mb", "high quality" | Target-size presets (Discord) are a concrete gap. |
| remove audio from video | online, iphone, "without watermark" | Watermark complaint visible. |
| screen recorder online | "free no watermark", "with audio" | Watermark complaint visible. |
| speech to text / text to speech | free, online, AI, unlimited | AI-heavy; model size and licence are the issue. |
| ocr image to text | free, online, "i love pdf" | Clear job, browser OCR (Tesseract WASM) exists. |
| zip extract online | free, "large files", "google drive", url | Small, odd, real. |
| metadata remover pdf | free, exif remover pdf, scrubber | Fits the privacy line, PDF side of EXIF. |
| csv to json | converter, online, python | Commodity, dev. |
| timer online / pomodoro | aesthetic, "for study", "with sound" | Design-led intent: matches a minimal black-and-white line. |
| color contrast checker | accessibility, wcag, image, figma | Design/dev niche with a clear single job. |
| mortgage / bmi calculator | country names | Locale-bound; ad-driven field, weak fit. |
| invoice generator / resume builder | free, "no sign up" not shown; "reddit" shown | Account walls likely; not tested. |

## 2. Supply side: who serves it, how well, what the catch is

- **PDF tools.** Free tiers are capped: Smallpdf is usually described as 2 tasks per hour (some sources say per day), Sejda 3 per hour, per a [roundup of PDF tool limits](https://www.techrepublic.com/article/news-best-free-pdf-editors-2026-privacy-limits/) and [vendor comparisons](https://wildandfreetools.com/blog/smallpdf-alternatives-free). A [May 2026 review cited there](https://www.techrepublic.com/article/news-best-free-pdf-editors-2026-privacy-limits/) found eight popular services uploaded files with retention from about 1 h to 48 h (I did not open the review). **But the "no upload" PDF slot is already crowded with look-alikes:** I found [pdkef](https://github.com/shlomsh/pdkef), [PDFoss](https://github.com/Er4nant/pdfoss), [DoxDock](https://awesome.ecosyste.ms/projects/github.com%2Fmithun-srinivas%2Fdoxdock), Parchment, and a dozen [dev.to launch posts](https://dev.to/mithomania/how-i-built-15-pdf-tools-that-never-upload-your-files-100-in-the-browser-4n9e), mostly with few stars. Self-hosted [Stirling-PDF](https://ossinsight.io/analyze/Stirling-Tools/Stirling-PDF) (about 90k stars) owns the open-source side. Reading: demand is large, "no upload" is not a differentiator, the open slot is quality plus single-job pages.
- **QR codes.** Many "free" generators make dynamic codes that die after a trial: [Egoditor 14-day trial, QRFY 7 days, QR Tiger 500 scans](https://northpennnow.com/news/2026/apr/02/your-qr-code-stops-working-the-moment-you-stop-paying/), with [Trustpilot complaints](https://uk.trustpilot.com/review/www.qr-code-generator.com?page=2) such as a user billed over 160 EUR for a code they thought was static (vendor and review text, unverified). A [Microsoft forum thread](https://techcommunity.microsoft.com/discussions/windows11/what-is-the-best-qr-code-generator-without-expiration/4505070/replies/4548989) asks for one without expiry. A static, client-side generator is trivial to build; the catch for us is that it is a commodity once explained. Gap: trust ("this code never expires, nothing is stored").
- **Dev tools.** [IT-Tools](https://thenewstack.io/it-tools-brings-many-useful-developer-tools-into-one-convenient-location/) (80+ tools, GPL-3.0, self-host) and [CyberChef](https://alternativeto.net/software/cyberchef/about) (client-side) serve the privacy-minded. Public formatters monetise with ads (general knowledge; not checked per site). Gap: per-job pages that are fast, ad-free and have a clean design. Dev traffic converts to stars and links, not to repeat visits (feature-map says the same for favicon).
- **Video and audio.** Browser tools exist on [ffmpeg.wasm](https://dev.to/terabold/how-i-built-a-100-client-side-media-converter-using-react-and-ffmpeg-wasm-3bfh) and [WebCodecs](https://dev.to/terryshine/introducing-vidcompress-in-browser-video-compression-for-developers-who-hate-uploading-files-e0e) (VidCompress has a Discord 10 MB preset; whether it is open source is unknown). Limits are real: [ffmpeg.wasm is about 5-10x slower than native, core about 25 MB, memory ceiling a few hundred MB](https://dev.to/baojian_yuan/moving-ffmpeg-to-the-browser-how-i-saved-100-on-server-costs-using-webassembly-4l9f) (developer blog figures). Fits "very fast" only with WebCodecs and small files; mobile is the risk.
- **The auction side.** Head terms (merge pdf, compress pdf, remove background, QR generator) are owned by iLovePDF (40.22M visits Oct 2026 per the feature-map's Semrush read), Adobe, Canva, Smallpdf. A new domain will not bid on these in paid search at any sane cost, and I have no CPC numbers. Practical reading: compete in the long tail and in AI answers (see MCP spec), not on head-term ads. Paid ads are Ícaro's money; default is none.

## 3. Scoring

Scale 1 to 5 each. Demand = autocomplete breadth plus visible paywall/upload complaints. Gap = how weak the dedicated supply is (5 = empty). Effort: 5 = very cheap. Privacy fit, Design fit (one clean black-and-white page), MCP = value as an agent-callable tool, Risk: 5 = low risk (trademark, legal, model licence). Total = sum of 7 (max 35). Scores are my judgement from the evidence above; they are not measured.

## 4. Ranked list (30 tools)

Image rows (I) come from feature-map.md and keep its evidence; scores and ranking are re-checked here. Non-image rows (N) use section 1 and 2 evidence. Nothing is cut: lower rows are later, not dropped.

| Rank | Tool | Src | Demand | Gap | Effort | Privacy | Design | MCP | Risk | Total | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Remove background | I1 | 5 | 3 | 2 | 5 | 5 | 5 | 2 | 27 | Biggest demand; model licence check; 40-100 MB download |
| 2 | EXIF / metadata remover (image) | I51 | 3 | 3 | 5 | 5 | 5 | 4 | 5 | 30 | Strongest brand fit; lossless strip plus "what was inside" view |
| 3 | HEIC to JPG | I48 | 4 | 3 | 4 | 5 | 4 | 4 | 5 | 29 | Many incumbents upload or show ads |
| 4 | PDF metadata remover | N | 3 | 4 | 4 | 5 | 5 | 4 | 5 | 30 | Autocomplete shows 5+ variants; same promise as 2 |
| 5 | Compress to a target size (image, PDF) | I50/N | 5 | 3 | 3 | 5 | 4 | 4 | 5 | 29 | "to 1mb", "100 kb" intent; head term lost, target-size long tail open |
| 6 | Compress video to a size (Discord 10/25 MB) | N | 4 | 3 | 2 | 5 | 4 | 3 | 5 | 26 | WebCodecs fast path; mobile and codec risk |
| 7 | Background blur | I17 | 4 | 4 | 3 | 5 | 5 | 4 | 4 | 29 | Reuses blur engine and cutout model |
| 8 | Perspective correction | I6 | 3 | 4 | 4 | 5 | 5 | 3 | 5 | 29 | No model; document photos |
| 9 | Straighten | I5 | 3 | 4 | 5 | 5 | 5 | 3 | 5 | 30 | Cheapest; pairs with 8 |
| 10 | OCR image to text | N | 4 | 3 | 3 | 5 | 4 | 5 | 4 | 28 | Tesseract WASM; language packs add size |
| 11 | Object removal | I24 | 5 | 3 | 1 | 5 | 4 | 3 | 3 | 24 | LaMa local; heavy; misuse risk |
| 12 | Upscale | I23 | 5 | 2 | 1 | 5 | 4 | 4 | 3 | 24 | Others already claim local; quality bar high |
| 13 | Static QR generator (never expires) | N | 5 | 3 | 5 | 5 | 5 | 5 | 5 | 33 | Trust angle: no expiry, no store. Commodity once copied |
| 14 | Cron expression explainer | N | 3 | 3 | 5 | 5 | 5 | 4 | 5 | 30 | Clear single job, dev audience |
| 15 | JWT decoder (offline) | N | 3 | 3 | 5 | 5 | 5 | 4 | 4 | 29 | "offline" intent; never paste a token to a server |
| 16 | Color contrast checker | N | 3 | 3 | 5 | 5 | 5 | 4 | 5 | 30 | Accessibility angle; image variant exists in autocomplete |
| 17 | Timer / pomodoro (minimal) | N | 4 | 3 | 5 | 5 | 5 | 1 | 5 | 28 | Aesthetic intent matches the line; low MCP value |
| 18 | PDF merge / split | N | 5 | 1 | 3 | 5 | 4 | 4 | 5 | 27 | Crowded by iLovePDF and many clones; only if quality wins |
| 19 | Sign PDF (no account) | N | 4 | 2 | 3 | 5 | 4 | 2 | 3 | 23 | Legal weight of a signature; keep claims narrow |
| 20 | Video to GIF | N | 4 | 2 | 3 | 5 | 4 | 3 | 5 | 26 | ezgif owns it; wedge is "no upload, no watermark" |
| 21 | Audio trim | N | 3 | 3 | 4 | 5 | 4 | 3 | 5 | 27 | Small job; web audio API |
| 22 | Remove audio from video | N | 3 | 3 | 4 | 5 | 4 | 3 | 5 | 27 | Watermark complaints visible |
| 23 | Zip extract online | N | 3 | 3 | 4 | 5 | 4 | 2 | 4 | 25 | Odd but real (large files, Drive) |
| 24 | Add watermark (batch) | I13 | 4 | 2 | 3 | 5 | 4 | 3 | 4 | 25 | Photographers; unpublished work |
| 25 | Add grain | I40 | 2 | 4 | 5 | 5 | 5 | 2 | 5 | 28 | Designer niche; cheapest |
| 26 | Color picker + palette | I36/37 | 4 | 1 | 5 | 5 | 4 | 2 | 5 | 26 | One page, not two; many equivalents |
| 27 | Image to SVG | I55 | 4 | 2 | 3 | 5 | 4 | 3 | 5 | 26 | Local trace below leader quality |
| 28 | Speech to text / text to speech | N | 4 | 2 | 1 | 5 | 3 | 4 | 2 | 21 | Heavy models, licences |
| 29 | Denoise / AI sharpen | I21/22 | 3 | 3 | 1 | 5 | 4 | 2 | 3 | 21 | Model-bound |
| 30 | Photo to pixel art / halftone / duotone / curves | I56/57/38/34 | 2 | 4 | 5 | 5 | 5 | 1 | 5 | 27 | Cheap on a shared shader engine; small audiences |

Notes on the table. Totals are plain sums and I sorted by my recommendation order, not strictly by total: ranks 1 to 12 mix privacy-core and highest-demand image tools first because the family starts from Blur My Image's existing audience ([audience.md](../audience.md)); the static QR generator scores highest (33) but is a commodity that does not carry the "family" story, so it is a candidate for the cheap, fast second wave. Rows I did not score because the evidence is thinner are listed in the open questions. Face blur, plate blur, crop, resize, rotate, watermark remover, cartoon, collage, mockup and the other feature-map SKIPs stay where feature-map put them (use-case pages of Blur My Image, or commodities); they are ordered last, not cut.

Trademark rule carried over: no "Photoshop", "Adobe", "iLovePDF" or "Canva" in names or domains. Model licence unverified for background removal, upscale, object removal, speech: check before any build.

## 5. Recommended first 5

1. **Remove background.** The largest demand in the whole research and the wedge "no upload, full resolution, no account" is credible only on-device. Cost: model licence check and size. Shares the segmentation engine with 7.
2. **EXIF and metadata remover (image, then PDF).** Strongest fit with the brand promise ([audience.md](../audience.md) motive: strip metadata for sensitive photos). Cheap, low risk, and "here is what was inside" is a visible differentiator. PDF metadata is a free second page of the same tool.
3. **Compress to a target size.** The head term is lost, but "to 1mb", "to 100 kb" and "for Discord" are the typed intents. One tool, image first, video later (6 stays in the list).
4. **Background blur.** Real gap among dedicated sites (feature-map), nearly free once 1 exists, and directly extends the current product.
5. **HEIC to JPG.** Large "just do it" intent and many uploading incumbents; the privacy story (phone photos) is easy to tell.

Not first but cheap and close behind (nothing cut): static QR (fast, trust angle), straighten plus perspective (one page pair), cron explainer, JWT offline, contrast checker. The rest stay in the table in order.

Why not PDF merge or split first: the "no upload" PDF slot already has many launches and Stirling-PDF owns open source; it can still ship, later, if quality is clearly better.

## 6. Family positioning

**Common to every tool (the promise):** one job per page; runs in your browser, files do not leave the device (each tool states what is downloaded, such as a model file); no account; no ads, no watermark; open source with a public repo link on every page; very fast (first result without a wizard). Black and white, one type family, no illustrations beyond the tool itself. Per-tool promise = the job in plain words ("Remove a background. Nothing leaves your device.").

**What a visitor should feel:** "this is a tool, not a product trying to sell me something." Calm, quick, trustworthy; the page ends when the job is done.

**Proof, not slogan.** Competitors already claim "no upload"; one conflicts with itself on its own FAQ (feature-map, WaveSpeed face blur). So each page needs a verifiable claim: no network request after load (checkable in the Network tab, as many dev posts tell readers to do), strict CSP, and a visible statement of any model download. Claim "open source" only for a repo that is public today; check before each launch.

**Naming and domains (no purchase).** Pattern options: (a) one family brand with the job as the name, `<brand>/remove-background`; (b) one domain per job, `removebackground.<tld>`. Feature-map warns that near-identical thin pages on new domains look like scaled low-value content (its own caution, no source checked) and each domain needs its own backlinks. Recommendation: one family domain with one clean URL per tool, the job in the URL, plus the MCP subdomain Ícaro asked for ([mcp-for-agents.md](../../product/specs/mcp-for-agents.md)). Default: no purchase; keep using `*.vercel.app` until Ícaro decides (D-016, Q-005). The second project, Shotmask, already runs on its own `shotmask.vercel.app` with a public MIT repo ([status](file:///home/icaro/dev/shotmask/docs/product/status.md), read-only), so a family means shared design system and repo conventions, not a shared code base by default.

**Agents.** A tool is more discoverable to agents if it has a stable URL, a one-line job description, and (later) an MCP entry; the MCP privacy statement must differ from the web app's, since a remote MCP receives the file ([spec](../../product/specs/mcp-for-agents.md)).

## 7. Open questions for Ícaro

1. **Family domain or one domain per tool?** Recommendation: one family domain, one URL per tool. Default: none bought; stay on `vercel.app`.
2. **Approve the first 5 (remove background, metadata remover, compress to size, background blur, HEIC to JPG)?** Recommendation: yes, in that order. Default: order stays as is; nothing starts until a backlog item exists.
3. **Google Ads Keyword Planner access** for real volumes and CPC? Recommendation: yes, with a free account and no ad spend. Default: no, rely on autocomplete and Search Console after launch.
4. **Model licences** for background removal, upscale, inpainting: who checks? Recommendation: Dev Quality checks before any model is added. Default: no model ships unchecked.
5. **Non-image tools in the family (QR, cron, JWT, contrast, timer)?** Recommendation: yes, as cheap fast pages after the first 5, because they extend reach to developers and share the same promise. Default: image tools first; non-image later, ordered not cut.
6. **MCP per tool** (see Q-027, Q-028 and BMI-139): this research ranks MCP value per tool; decision still waits on the architecture spec. Default: no change.
7. **Where to find Reddit, HN, Trends and AlternativeTo evidence?** I could not reach them. Recommendation: a second pass with direct access (or Ícaro's logged-in browser) before launch copy is written. Default: ship nothing that depends on those claims.

## Commands and sources used

- `curl -s -G https://suggestqueries.google.com/complete/search --data-urlencode "q=<phrase> " -d client=firefox -d hl=en` for 40 phrases (listed in section 1).
- Web searches (generic queries): client-side PDF tools "no upload"; Stirling-PDF stars and ffmpeg.wasm browser conversion; PDF free-tier limits and upload retention; IT-Tools and CyberChef; QR expiry and dynamic code complaints; WebCodecs video compression.
- Local files read: `.local/tool-sites/feature-map.md`, `docs/marketing/audience.md`, `docs/product/specs/mcp-for-agents.md`, `docs/product/decisions.md` (D-016 lines), shotmask `docs/product/status.md`.
