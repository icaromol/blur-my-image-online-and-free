# SEO and auction read for the tool family

Research date: 2026-11-29. Scope: the 10 build candidates in the ranked shortlist of [feature-map.md](../../../.local/tool-sites/feature-map.md) (git-ignored, local only), plus a short check of other single-purpose tool categories. The extra candidates that the strategist adds to `demand-research.md` were not in the repo when this was written, so they are not covered here.

Every number below is an estimate from a third-party snapshot unless it says otherwise. Read the "Evidence limits" section before using any figure.

## 1. What this adds to the existing research

[feature-map.md](../../../.local/tool-sites/feature-map.md) already covers 59 features, their SERP snippets and autocomplete strings. This file does not repeat that table. It adds:

- CPC and volume snapshots for the three candidates where a public snapshot exists (HEIC to JPG, image upscaler, remove background).
- A second SERP pass on the 10 shortlisted tools, checking what kind of page ranks and whether the "no upload" and "no sign-up" claims hold up in the result text.
- Persona and intent clusters per tool, mapped to [audience.md](../audience.md).
- Site structure, structured data, Core Web Vitals budget, GEO/AEO, MCP discovery and backlink sources.
- A priority order and a 90-day plan per launch.

## 2. Evidence limits

- **Google Keyword Planner was not reached.** It needs a Google Ads account. This session has no access to one and did not try to log in. A person with access should export the 10 terms in section 3 before any budget decision.
- **Bing Keyword Planner, Ahrefs and paid Semrush were not reached.** The only volume and CPC figures come from public Semrush overview pages. Those pages carry a "last updated" date, and the date and country are not always stated.
- **The Semrush figures disagree with each other.** For "remove bg", one snapshot shows a CPC near $0.01 and another shows $0.14 to $0.25. Treat the CPC as a range, not a number.
- **The search tool returns organic links and snippets, not a rendered results page.** So this file does **not** verify paid ad counts, AI Overviews or "People also ask" boxes. Those rows are marked "not checked" below.
- **Autocomplete was not rerun in this session.** The autocomplete strings used are the ones recorded in feature-map.md on 2026-11-22.
- **Competitor privacy claims come from snippets.** Phrases such as "runs in your browser" or "file never leaves the device" are the vendors' own text. None of the competitor pages was opened in this session, and none of the claims was tested.

## 3. Auction read (CPC and competition)

| Term | Volume (estimate, per month) | CPC (estimate) | Source | Confidence |
| --- | --- | --- | --- | --- |
| heic to jpg | ~246,000 | ~$0.47 | [Semrush, heictojpg.com overview, updated 2025-06-12](https://sv.semrush.com/website/heictojpg.com/overview) (country not stated) | Low |
| convert heic to jpg | ~60,500 | ~$0.65 | same | Low |
| heic to jpg converter | ~27,100 | ~$0.56 | same | Low |
| heic to jpeg | ~18,100 | ~$0.47 | same | Low |
| ai image upscaler | ~214,800 | ~$1.22 | [Semrush, upscale.media overview, updated 2025-04-15](https://nl.semrush.com/website/upscale.media/overview) | Low |
| image upscaler | ~240,500 | ~$1.57 | [Semrush, imageupscaler.com overview, updated 2025-09-16](https://sv.semrush.com/website/imageupscaler.com/overview) | Low |
| upscaler | ~45,400 | ~$1.56 | same | Low |
| remove background | ~15,000,000 | ~$0.14 to $0.25 | [Semrush, remove-background.com overview (undated in results)](https://www.semrush.com/website/remove-background.com/overview/) | Low |
| remove bg | ~12,200,000 to 17,500,000 | ~$0.01 to $0.14 (one snapshot is inconsistent) | [Semrush, remove.bg overview, updated 2025-09-11](https://cw.semrush.com/website/remove.bg/overview) and [Italian snapshot, 2026-01](https://it.semrush.com/website/remove-background.com/overview) | Low |

Not measured for any other shortlisted tool: EXIF remover, object removal, background blur, straighten, perspective, batch watermark, grain. For those, the proxy is in section 4.

**How to read it**

- **Upscaler has the highest CPC and high volume.** The paid side is valuable and crowded. That makes it worth ranking for if the on-device quality holds up. It is also the most expensive tool to build.
- **HEIC to JPG has the best volume-to-effort ratio.** Its CPC is lower than upscaler's, but the volume is high, the build is small, and the result pages are mostly upload-based (section 4).
- **Remove background has the largest volume but a low CPC.** The value is organic traffic, not ad revenue. The head term belongs to remove.bg, which Semrush puts at about 76.5 million visits a month ([feature-map.md](../../../.local/tool-sites/feature-map.md), section 3a). Winning the head is not realistic. The long tail is.
- **Who bids:** from feature-map.md, the Semrush traffic leaders in this space are remove.bg, iLoveIMG, Pixelcut, Cloudinary and Wallpapers.com. Ad counts per query were not checked.

## 4. Per-tool read

Each tool gives: persona, keyword clusters, SERP read, auction read, SEO priority, risk. Cluster terms come from feature-map autocomplete unless marked "(SERP)", which means they appear in the result titles from this session's search. No term here has a verified volume unless section 3 says so.

### 4.1 HEIC to JPG

- **Persona:** P2 and P3 (phone-first). iPhone photos are the common source.
- **Clusters:** head "heic to jpg", "convert heic to jpg", "heic to jpg converter", "heic to jpeg" (section 3). Free: "heic to jpg free" (autocomplete). Privacy: "heic to jpg no upload" (SERP, query searched). Alternatives: not measured.
- **SERP read:** mostly upload sites. [ezgif](https://ezgif.com/heic-to-jpg) (uploads, files deleted after 1 hour per snippet), [Zamzar](https://www.zamzar.com/convert/heic-to-jpg/) and [FreeConvert](https://www.freeconvert.com/heic-to-jpg) (upload). [Cloudinary](https://cloudinary.com/tools/heic-to-jpg) and [Wondershare](https://videoconverter.wondershare.com/heic-to-jpg.html) also appear. Browser-based claims exist on [Picflow](https://picflow.com/convert/heic-to-jpg), [W3Schools](https://www.w3schools.com/tools/tool_heic_to_jpg.php) and [jiban70.github.io](https://jiban70.github.io/heic-to-jpg.html). Those are the only result pages that make a no-upload claim, and none was opened.
- **Gap:** a well-built, verifiable no-upload page. Upload incumbents have domain strength; the no-upload pages are few and thin.
- **Auction:** CPC $0.47 to $0.65, the best commercial value per query in this file.
- **SEO priority:** **1.** High volume, real CPC, weak no-upload competition.
- **Risk:** HEIC decoding in WebAssembly is slow on older phones; the claim "no upload" needs the DevTools check before it is written.

### 4.2 Remove background

- **Persona:** no existing persona fits. audience.md's "Creators wanting an aesthetic blur" (segment 6) is closest, and that segment is "not targeted in v1". A small seller with product photos (P2-like) is the likely user; that is a hypothesis, not evidence. **Ask the strategist to test a P4 persona before the page brief is written.**
- **Clusters:** head "remove background from image", "remove bg" (section 3). Free and no sign-up: "free background remover no sign up" (SERP query, and the autocomplete modifiers free, online, iPhone, Photoshop, AI, HD, Canva listed in feature-map). Privacy: "background remover no upload" (not measured). Alternatives: "remove.bg alternative" (not measured; test before writing).
- **SERP read:** tool pages and guides. [Pixelcut](https://www.pixelcut.ai/remove-background) claims free, no watermark, no sign-up. [Fotor](https://www.fotor.com/how-to/remove-background/) claims a free HD download. [Cutout.Pro](https://www.cutout.pro/learn/blog-remove-background-online/) lets you preview with no account, but the snippet says the download needs a free account and one credit. [Pixlr](https://pixlr.com/remove-background/) shows sign-up prompts. [Wallpapers.com](https://wallpapers.com/tools/background/remove-background/) and [Template.net](https://template.net/ai-background-remover) claim no sign-up. [DEV guide](https://dev.to/chmoez/remove-background-from-image-free-no-signup-the-practical-guide-4mmm) is a how-to. Most "no sign-up" claims are self-reported.
- **Gap:** a page that says exactly what is free and what is not, and that works with no network request after load. The sign-up gap is real in the snippets; the quality gap is not measured.
- **Auction:** CPC about $0.14 to $0.25 (low). Big volume, cheap clicks. Organic is the only real route.
- **SEO priority:** **2.** Highest volume, but the head is unreachable. Target the long tail and the "no sign-up" and "no upload" modifiers.
- **Risk:** the feature-map flags that several cutout models are non-commercial. Licence check before any model is named on a page. Keep "offline" out of titles until a network check confirms it.

### 4.3 AI image upscaler

- **Persona:** no existing persona. Likely users are people with old or low-resolution photos, which is not in audience.md. **Gap in the personas.** The strategist should decide whether it belongs to P3 (family photos) or a new persona.
- **Clusters:** "ai image upscaler" (~215K), "image upscaler" (~240K), "upscaler" (~45K), "img upscaler" (~22K) (section 3). Free: "free ai image upscaler" (feature-map autocomplete: AI, free, 4K, HD, 8K modifiers).
- **SERP read:** [WaveSpeed](https://wavespeed.ai/free-tools/image-upscaler) says in-browser. [Watermarkly](https://watermarkly.com/upscale-image/) says on-device and caps the free tier at 10 files a day. [Pixelcut](https://www.pixelcut.ai/image-upscaler?from=ziyuai.com) uploads and caps free use. [Fotor](https://fotor.com/image-upscaler), [Cloudinary](https://cloudinary.com/tools/image-upscale) and [Topaz](https://www.topazlabs.com/tools/upscale) are upload-based or paid. [Atlas Cloud](https://www.atlascloud.ai/hi/ai-tools/free-ai-image-upscaler) runs at 2x and downloads model weights on the first run. Several small sites (Product Hunt, Neura, Mytools) make local-processing claims without a verifiable page.
- **Gap:** a local upscaler with a clear first-run download size and a visible limit. The local claim is common, so it does not separate us alone.
- **Auction:** CPC $1.22 to $1.57, the highest in this file. The paid side is valuable. Ad counts were not checked.
- **SEO priority:** **3** for value; build effort is high (feature-map ranks it 7th for build). **Decide the order with Ícaro** before writing a brief.
- **Risk:** model size and mobile memory. The quality bar has to be met before the page promises "4K" or "8K", which are vendor claims.

### 4.4 EXIF remover

- **Persona:** A1 (journalists and safety trainers, [audience.md](../audience.md) pillar "Private by construction"), P1 (documents and screenshots with metadata), P2 (phone photos carry GPS). The GPS-in-listing risk is a hypothesis for P2; no source was checked.
- **Clusters:** "remove exif data", "exif remover online", "strip exif metadata", "remove metadata from image", "exif stripper" (SERP titles). Volume not measured.
- **SERP read:** [ezgif](https://ezgif.com/exif-remover) (uploads, deletes after 1 hour per snippet), [Simple Image Resizer](https://simpleimageresizer.com/remove-exif) (uploads, deleted after 24 hours per snippet), [Cloudinary](https://cloudinary.com/tools/remove-metadata-from-image) (upload). Browser claims: [Proton Drive](https://proton.me/drive/metadata-remover), [Compresto](https://compresto.app/tools/exif-data-remover), [W3Schools](https://www.w3schools.com/tools/tool_exif_remover.php). [Unite.AI](https://www.unite.ai/tools/exif-metadata-remover/) warns that its output is re-encoded, which changes JPG and WebP bytes. Open-source reference on the SERP: [ExifExodus (MIT)](https://github.com/dmotz/ExifExodus), and ExifCleaner, named in the metadata section of the paulaime awesome-privacy list (URL not opened).
- **Gap:** a lossless strip (no re-encode) that shows what was found before it is removed. Only the feature-map's differentiator, not a claim seen on the SERP.
- **Auction:** not measured.
- **SEO priority:** **4** on measured evidence, but the strongest **brand** fit. Raise it if the strategist's journalist and safety-trainer channels (A1) are the first distribution.
- **Risk:** the lossless claim must be tested on real files before it appears in copy.

### 4.5 Object removal

- **Persona:** P2 (remove a stray item from a listing photo). A hypothesis, not checked. P1 is a weak fit, since the job is not blur.
- **Clusters:** "remove object from photo" (SERP query), "online free", "no sign up", "online free HD", "iPhone" (feature-map autocomplete).
- **SERP read:** [Cloudinary](https://cloudinary.com/tools/remove-object-from-photo), [Picsart](https://picsart.com/ja/ta/remove-object-from-photo/), [Kapwing](https://kapwing.com/ai/remove/object) and [Krea](https://www.krea.ai/apps/edit/remove-object) are upload tools. [Bannerbear](https://www.bannerbear.com/tools/image/free-online-ai-object-remover-tool/) and [WaveSpeed](https://wavespeed.ai/free-tools/remove-object-from-photo) claim local LaMa processing. [Upsampler](https://upsampler.com/free-object-remover-no-signup) has no sign-up but runs on shared free GPUs with a daily limit. [AI Studios](https://www.aistudios.com/tools/ai-object-remover-free) needs a sign-up for full quality. [Cleanup.pictures](https://www.ghacks.net/2021/10/23/remove-objects-from-your-photos-with-cleanup-pictures/) is widely cited, and G Hacks argues it collects data; treat that as one source's view.
- **Gap:** the local claim exists (Bannerbear, WaveSpeed). The gap is quality and a clear mask UX, which are not measured here.
- **Auction:** not measured.
- **SEO priority:** **5.** Crowded SERP with several big brands; heavy build.
- **Risk:** the model is large and the mask brush is UX work. Misuse risk on other people's images is low for this tool, but must be kept in mind.

### 4.6 Background blur

- **Persona:** segment 6, creators, which audience.md says is "not targeted in v1". audience.md also says "we still rank on 'blur background' pages if they convert". That decision was already made; this file keeps it.
- **Clusters:** "blur background" (feature-map autocomplete: online, image, photo, iPhone, CapCut, online free), "blur background photo online free no watermark" (SERP query).
- **SERP read:** Adobe runs many country-specific pages of the same tool ([Adobe, Irish](https://www.adobe.com/ie/photoshop/online/blur-background.html), [Philippines](https://www.adobe.com/ph_en/photoshop/online/blur-background.html), [Malaysia](https://www.adobe.com/my_en/photoshop/online/blur-background.html), [Indonesia](https://www.adobe.com/id_en/photoshop/online/blur-background.html)). That is a programmatic pattern, not something to copy. [Canva](https://www.canva.com/features/photo-blur/) and [Kapwing](https://kapwing.com/tools/blur/image-background) (watermark on the free plan, per the snippet). [Pixelcut](https://www.pixelcut.ai/tools/blur-background) (free HD, no watermark, upload), [WaveSpeed](https://wavespeed.ai/free-tools/blur-photo-background) (in-browser claim), [Wallpapers.com](https://wallpapers.com/tools/background-blurring) (in-browser claim).
- **Gap:** small. WaveSpeed and Wallpapers.com already claim "in browser, no watermark, no sign-up".
- **Auction:** not measured.
- **SEO priority:** **6.** The query fits best inside Blur My Image's own blur pages, not on a new tool site. This is a decision for Ícaro: a separate tool site would split the same intent from the existing product.
- **Risk:** cannibalisation with Blur My Image's pages.

### 4.7 Straighten

- **Persona:** P2 (photos of cars or rooms taken at an angle) and photographers. Photographers are not in audience.md.
- **Clusters:** "straighten image", "straighten photo online", "straighten image online free", "horizon straightener", "photo straightener" (feature-map autocomplete), "deskew image" (SERP title).
- **SERP read:** [Cloudinary Deskew](https://cloudinary.com/tools/deskew-image) (auto-detect, 20 MB limit per snippet). [Imageonline.io](https://imageonline.io/image-straightener/) (manual slider, says no upload). [AngleFix](https://www.producthunt.com/products/anglefix) (Product Hunt launch, slider and ±1°/±5° buttons). [Imagen AI](https://imagen-ai.com/tools/photo-straightener/) has many locale copies of the same page; that is programmatic, not something to copy. [Fotor](https://www.fotor.com/features/straighten/), [Canva](https://www.canva.com/features/photo-straightener/), [CapCut](https://www.capcut.com/resource/straighten-photo).
- **Gap:** a clean manual tool with an honest "auto-detect is not here" line, or an auto-detect with a verifiable local claim. Competition looks light (the SERP is mostly suites and one Product Hunt launch).
- **Auction:** not measured.
- **SEO priority:** **7.** Low competition, small demand, cheap build.
- **Risk:** volume unknown; a small page may never rank for a large term.

### 4.8 Perspective correction

- **Persona:** P1 (whiteboard and document photos in work or school), P2 (documents for sale). The document use case has a privacy angle: identity papers.
- **Clusters:** "fix perspective photo" (feature-map autocomplete: dominated by Photoshop how-tos), "perspective correction online free", "keystone correction", "straighten whiteboard photo" (SERP title), "document scan perspective" (SERP title).
- **SERP read:** one domain, [wildandfreetools.com](https://wildandfreetools.com/blog/fix-photo-perspective-online-free/), has at least 10 blog posts and a tool page in these results. That is a content network, not a single competitor. Others: [Cloudinary](https://cloudinary.com/tools/perspective-warp), [Wallpapers.com](https://wallpapers.com/tools/edit-manipulate/perspective-warp/) (in-browser, no upload claim), [Document Scans on GitHub Pages](https://oathanrex.github.io/perspective-fix/).
- **Gap:** a page that treats document photos as sensitive and says so. Not measured as demand.
- **Auction:** not measured.
- **SEO priority:** **9.** Demand unmeasured; one domain controls much of the SERP.
- **Risk:** "Photoshop" is in most of the autocomplete. Do not use it in titles (feature-map trademark rule).

### 4.9 Batch watermark

- **Persona:** photographers and sellers (not in audience.md as personas). A hypothesis.
- **Clusters:** "add watermark to photos", "batch watermark", "watermark images online free", "batch watermark no upload" (SERP query).
- **SERP read:** [WaveSpeed](https://wavespeed.ai/free-tools/add-watermark) (up to 100 images, in-browser claim), [Framebird](https://framebird.io/image-watermark) (presets, says files stay on device), [Batch Watermark on Product Hunt](https://www.producthunt.com/products/batch-watermark) (says on device), [Proton Drive](https://proton.me/drive/image-watermark), [Fotor](https://www.fotor.com/features/batch-watermark/) (upload, up to 50), [Cloudinary](https://cloudinary.com/tools/batch-watermark) (upload).
- **Gap:** small. Three or four local batch tools already exist. The position presets and no-upload promise are not enough on their own.
- **Auction:** not measured.
- **SEO priority:** **9.**
- **Risk:** a watermark tool can be used to hide the real owner of an image. Low risk, but the copy should not overpromise.

### 4.10 Film grain

- **Persona:** designers and creators (not in audience.md).
- **Clusters:** "add film grain to image" (SERP query), "grain filter", "add noise effect", "film grain online free" (SERP titles).
- **SERP read:** [Fotor](https://www.fotor.com/features/add-film-grain-to-photo/), [Cloudinary](https://cloudinary.com/tools/add-noise-effect), [Krea](https://www.krea.ai/nodes/app/salutarypleasingcassowary/grain-filter-app), [CapCut](https://www.capcut.com/resource/apply-grain-effect-online), [Pixelbin](https://www.pixelbin.io/ai-tools/grain-filter) (no sign-up, no watermark, under 10 MB), [Evoto](https://www.evoto.ai/features/add-film-grain-to-photo), [VSCO](https://www.vsco.co/features/photo-grain), [Topaz](https://topazlabs.com/film-grain/). Video and design vendors dominate.
- **Gap:** low. Vendors cover it.
- **Auction:** not measured.
- **SEO priority:** **10.** Cheapest to build, lowest SEO yield.
- **Risk:** none specific beyond the crowded SERP.

## 5. Other single-purpose tools (outside images)

The brief asked for this scope. This pass covered four categories with one search each. These are first signals, not research.

| Category | Query | What ranks | Gap signal |
| --- | --- | --- | --- |
| PDF compress | pdf compress online free no upload browser | [Smallpdf](https://smallpdf.com/compress-pdf) and [Soda PDF](https://www.sodapdf.com/compress-pdf/) (upload). A few browser claims: [PrintableTools Lab](https://yanqr213.github.io/printable-tools-lab/compress-pdf-no-upload/) and a [DEV guide](https://dev.to/shaishav_patel_271fdcd61a/how-to-compress-a-pdf-online-for-free-no-upload-reduce-file-size-instantly-4e50) | Upload-heavy SERP; a browser tool that does not rasterise text would be a real difference. The rasterising method in one snippet turns text into images. |
| JSON formatter | json formatter online free no sign up browser only | Many small sites, several with browser-only claims ([Zap-Hosting](https://zap-hosting.com/en/tools/developer-tools/json-formatter), [Tooljunction](https://www.tooljunction.io/tools/json-formatter), [DevToolLab](https://devtoollab.com/tools/json-formatter)) | Crowded by small sites. The gap is weak; no evidence of a missing feature. |
| Video trim | trim video online free no upload in browser | [Submagic](https://www.submagic.co/tools/trim-video) (no account, in-browser per FAQ), [OpenReplay](https://openreplay.com/tools/video-trimmer/) (no upload per snippet), [Bannerbear](https://www.bannerbear.com/tools/video/free-online-video-trim-tool-no-watermark/) (FFmpeg WASM, ~30 MB first download). Kapwing and HappyScribe upload. | Browser trimmers exist and rank. Not a gap; a crowded local space. |
| Audio converter | audio converter online free no upload browser mp3 | [Castos](https://castos.com/tools/audio-converter/), [AudioUtils](https://www.indiehackers.com/product/audioutils/revenue) (FFmpeg WASM), [Notevibes](https://notevibes.com/audio-to-mp3), [Softorino](https://convert.softorino.com/mp3-converter) claim local. Convertio and [ezgif](https://ezgif.com/audio-converter) upload. | Local claims common; the SERP is mixed. |

**What this says:** the "free, no upload, no account, instant" niche is not empty outside images either. Browser-local JSON, video and audio tools already rank. The clearest gap is in PDF, where the upload-heavy SERP is strong, but the demand has not been measured. Recommend a separate pass with a volume source before any of these becomes a build candidate.

## 6. Cross-cutting findings

### 6.1 Persona gaps

Four candidate tools (remove background, AI upscaler, object removal, film grain) have no matching persona in [audience.md](../audience.md). The strategist should either add a persona or confirm that these tools serve segment 6, which is not targeted in v1. Until then, page briefs for these tools have no persona to write for.

### 6.2 Sister product overlap

[shotmask](/home/icaro/dev/shotmask) (read-only here) is a public MIT redaction tool that covers passwords and keys with a bar. Its docs say the repo is public and that its first pages are the README and these docs ([shotmask/docs/product/status.md](/home/icaro/dev/shotmask/docs/product/status.md), updated 2026-11-29). Its target intent ("hide sensitive info in screenshot", "redact screenshot") overlaps persona P1 and the "Blur is not redaction" section. [D-052](../../product/decisions.md) already says that section will link to it. The family should link, not compete, on redaction queries.

### 6.3 Domain and URL constraints

- The README status is "pre-release... not deployed yet" (README line 5).
- D-016 and Q-022 keep the app URL out of the README and marketing until Ícaro says so. The current production URL is `blurmyimage.vercel.app`. The pages in this file therefore name no URL.
- Domains: buying one is Ícaro's decision (D-016). Nothing here assumes a purchase.
- The repo was checked with `gh repo view --json visibility`: it returns `PUBLIC` today (2026-11-29). The no-"open source" rule in the marketing skill is therefore satisfied on visibility. But the README still says pre-release, so copy should not say "try it now" until the README says the product is live.

## 7. Recommendations

### 7.1 Site structure

**Recommendation: one brand domain, one URL per tool, sub-paths for use-case pages** (for example `/heic-to-jpg/`, `/no-upload/`). Subdomains only for MCP servers, as [mcp-for-agents.md](../../product/specs/mcp-for-agents.md) already plans (`mcp.<domain>`).

- **Why:** one domain consolidates links and authority. Per-tool domains would each start from zero and would need their own backlinks (feature-map section 3c makes the same point).
- **Default in force:** no domain is bought and no URL is published (D-016). Structure is decided now, and a domain is a separate decision for Ícaro.
- **Alternative:** one domain per tool. Simpler to sell, slower to rank. Ícaro's call.

### 7.2 Programmatic-page risk

Several SERP leaders are programmatic: Adobe's country pages, Imagen AI's locale pages, Cloudinary's tool network, and one blog network on perspective. The rules in the marketing skill ("no doorway pages, no per-country duplicates") already apply.

- One page per distinct intent. Do not create `/remove-background-in-spain/`.
- Each page must put a working tool above the fold. Thin text pages do not rank under the Helpful Content signals that Google has described publicly (general knowledge, not checked in this session).

### 7.3 Structured data

Per tool page: `SoftwareApplication` with `applicationCategory` set to a multimedia or utility category, `operatingSystem` "Web browser", and `offers` with price `0` only if the free claim is true. Add `FAQPage` for the on-page questions. Caveat from general knowledge (not checked here): Google has shown FAQ rich results only to a narrow set of sites since 2023, so `FAQPage` mainly helps machines read the page, not the snippet.

### 7.4 Core Web Vitals budget for model-heavy tools

Budget, using Google's published thresholds (general knowledge, not checked here): LCP under 2.5 s, INP under 200 ms, CLS under 0.1, measured at the 75th percentile.

- Load the model after first paint, never inside the critical path. feature-map already plans this for PixiJS and WebP encoders.
- Show a "model loading" state with the download size. First-run downloads are 40 to 100 MB for segmentation models (feature-map section 3c), which dominates mobile data and memory.
- Do not state any size or speed number in copy until it is measured on a real phone.

### 7.5 GEO and AEO (being cited by AI answers)

- Put a one-sentence answer at the top of each page: what the tool does, and what it does not do (for example "does not detect faces automatically").
- Give the verification step. "Open the DevTools Network tab and check that no request sends the image" is a claim an AI answer can repeat and a person can check. The same step is already in [audience.md](../audience.md) for P1.
- Keep the FAQ to real objections (from audience.md). Do not invent questions.
- Not checked in this session: whether a specific `llms.txt` or AI-crawler setting helps. Do not claim it does until tested.

### 7.6 MCP registries and directories

[mcp-for-agents.md](../../product/specs/mcp-for-agents.md) says each tool gets a free MCP for agents and that discovery is an open question (BMI-142).

- The official registry is `registry.modelcontextprotocol.io`. It stores metadata only; the package must be on npm or PyPI first. The quickstart says the registry is in preview ([modelcontextprotocol.io/registry/quickstart](https://modelcontextprotocol.io/registry/quickstart), [source](https://modelcontextprotocol.io/registry/quickstart.md)). A third-party guide says the registry does not review submissions; that is a vendor blog, so it is unverified.
- **Recommendation:** list the MCP in the official registry at the same time as its package goes public. Do not list it before the privacy statement for the MCP exists (BMI-140, [mcp-for-agents.md](../../product/specs/mcp-for-agents.md)).
- Publishing to any registry is outward-facing. Ícaro decides when.

### 7.7 Backlink sources

Genuine mentions and listings only (no paid links, no link schemes, per the marketing skill).

- **Awesome lists:** [paulaime/awesome-privacy](https://awesome.ecosyste.ms/lists/paulaime%2Fawesome-privacy) (has a metadata-removal section, per the snippet), [edent/awesome-privacy](https://github.com/edent/awesome-privacy), [Lissy93/awesome-privacy](https://www.github.com/Lissy93/awesome-privacy). Check each list's contribution rules and recent activity before a PR. Only the EXIF tool is a natural fit today.
- **Alternatives lists:** AlternativeTo (launch-community owns this).
- **Product directories:** Product Hunt (launch-community owns this).
- **GitHub topics:** tag the repo with the tool names once it is public. That is a repo setting, so it needs Ícaro's go.
- **Genuine mentions:** dev.to posts about "no upload" tools already exist (for example [this one](https://dev.to/wplacetool/i-got-tired-of-uploading-sensitive-images-to-random-websites-so-i-built-a-local-only-blur-tool-581l), from audience.md). Answer those with the tool only when the post asks for one.

## 8. Priority order and 90-day plan

### 8.1 Priority order (SEO value, not build order)

1. **HEIC to JPG**: high volume, $0.47 to $0.65 CPC, upload-heavy SERP.
2. **Remove background**: largest volume, long-tail "no sign-up" and "no upload" modifiers.
3. **AI image upscaler**: highest CPC, crowded paid side, high build effort.
4. **EXIF remover**: strongest brand fit, A1 channel, demand unmeasured.
5. **Object removal**: crowded, heavy build.
6. **Background blur**: belongs with Blur My Image's own pages (decision needed).
7. **Straighten**: light competition, small demand.
8. **Perspective correction**: unmeasured demand, one domain controls much of the SERP.
9. **Batch watermark**: crowded local tools.
10. **Film grain**: cheap, lowest SEO yield.

**Build order is Ícaro's decision.** feature-map ranks build differently (remove background first, then object removal). The two lists differ because SEO value and build effort do not point the same way.

### 8.2 90-day SEO plan per launch

Day 0 is the day the tool's page goes live. Each tool follows the same steps.

- **Days 0 to 14:** publish the page with the verified claims only (DevTools network check done and recorded). Add `SoftwareApplication` and `FAQPage`, the sitemap entry, and Search Console verification (DNS or HTML tag, no analytics script). Check the page is served as prerendered HTML (not client-only JS).
- **Days 15 to 45:** submit to one awesome list and one alternatives list where the rules allow it. Answer any genuine "no upload" thread that asks for a tool. Do not post to forums without the launch-community draft and Ícaro's approval.
- **Days 46 to 90:** read Search Console queries for the page. Rewrite the title and meta description where a query has impressions and no clicks. Add a use-case section only where a query shows real demand. Stop any tool whose queries show no impressions after 90 days, and say so to Ícaro.

**Inputs needed before day 0:** a confirmed launch date; Search Console access for Ícaro; the strategist's P4 decision; and the no-upload checks for each tool.

## 9. Open questions for Ícaro

1. **Domain structure.** One brand domain with sub-paths (recommended) or one domain per tool? A domain is a purchase, so it is your call (D-016).
2. **Keyword Planner export.** Someone with a Google Ads account should export the terms in section 3. This is the single biggest gap in this file.
3. **Persona P4.** Remove background, upscaler and grain have no persona. Should the strategist write one, or does segment 6 stay out of v1?
4. **Background blur.** Ship as a new tool site, or as a mode of Blur My Image's own pages? Recommendation: the second.
5. **Build order.** SEO order (section 8.1) or feature-map build order? Both are reasonable; the choice changes which page is written first.

## 10. Evidence used

Searches (WebSearch, standard mode, 2026-11-29). Results are snippets, not opened pages.

- Remove background: `remove background from image free online no sign up`; `remove background keyword cpc cost per click` (returned general CPC guides, not usable); `remove.bg semrush organic keywords cpc monthly searches`.
- HEIC to JPG: `heic to jpg converter free online no upload`; `heic to jpg keyword cpc search volume`.
- EXIF: `remove exif metadata from photo online free privacy`.
- Object removal: `remove object from photo free online no sign up`.
- Upscaler: `image upscaler free online no upload in browser`; `image upscaler keyword cpc monthly search volume ai image upscaler`.
- Background blur: `blur background photo online free no watermark`.
- Perspective: `fix perspective photo online free document correction browser`.
- Straighten: `straighten crooked image online free horizon level tool`.
- Batch watermark: `batch add watermark to photos free online no upload`.
- Grain: `add film grain to image online free`.
- Other categories: `pdf compress online free no upload browser`; `json formatter online free no sign up browser only`; `trim video online free no upload in browser`; `audio converter online free no upload browser mp3`.
- MCP and backlinks: `official MCP registry how to publish an MCP server`; `awesome list privacy tools github image metadata browser tools`.

Repo and project checks:

- `gh repo view --json visibility -q .visibility` returned `PUBLIC` (2026-11-29).
- `git status --short` before writing: `docs/marketing/landing/home.md`, `docs/product/dispatch.md` and `docs/marketing/landing/privacy-check.md` were modified or untracked by others. This file's path, `docs/marketing/portfolio/`, was not in that list.

Not run: Google Keyword Planner, Bing Keyword Planner, Ahrefs, paid Semrush, SERP rendering (ad counts, AI Overviews, People Also Ask), Search Console, any competitor page opened, any network inspection of a competitor tool, any MCP registry submission.

## Sources

- Semrush overviews: [heictojpg.com](https://sv.semrush.com/website/heictojpg.com/overview), [upscale.media](https://nl.semrush.com/website/upscale.media/overview), [imageupscaler.com](https://sv.semrush.com/website/imageupscaler.com/overview), [remove-background.com](https://www.semrush.com/website/remove-background.com/overview/), [remove.bg](https://cw.semrush.com/website/remove.bg/overview).
- MCP: [modelcontextprotocol.io registry quickstart](https://modelcontextprotocol.io/registry/quickstart).
- Lists: [paulaime/awesome-privacy](https://awesome.ecosyste.ms/lists/paulaime%2Fawesome-privacy), [edent/awesome-privacy](https://github.com/edent/awesome-privacy).
- Competitor and SERP URLs are linked inline in sections 4 and 5.
