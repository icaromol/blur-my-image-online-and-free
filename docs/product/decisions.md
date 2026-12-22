# Decisions

Newest first. Each decision says what was decided, why, who decided and what it affects. Product scope decisions are Ícaro's.

## Open questions

Each question carries a recommendation and the default in force, so work doesn't wait on an answer. Ícaro overrides by saying so; no reply needed to keep the default.

### Q-034 — Should the brush grow back when the user zooms out?

BMI-157 makes the brush's maximum follow the viewport (viewport width ÷ zoom). As built, a `watch` clamps the brush down when the maximum shrinks (zoom in) and does not restore it when the maximum grows again (zoom out): a user who zooms in loses a large brush and must drag the slider again after zooming out. The Revisor flagged this as non-blocking note 2 in BLU-697. Recommendation: remember the last user-chosen size and restore it on zoom out when the constraint allows, because losing the size is surprising; it is a small, separate follow-up, not part of BMI-157. **Default in force: keep the current behavior (shrink on zoom in, no restore on zoom out).** Raised 2026-12-07 (BLU-699). **Answered 2026-12-07 (BLU-611 mission `211503a0`, direct):** keep the current behavior — the brush shrinks on zoom in and is not restored on zoom out; no follow-up item is opened. Recorded in D-062.

### Q-033 — Does the unsaved-work warning cover only the topbar logo, or every way out of the editor?

Ícaro asked (BLU-230 comment of 2026-12-02; BMI-161, D-060) for a warning when the user clicks the topbar logo with unsaved work. The topbar also holds the GitHub link and the language selector, which navigate away from the editor too. Recommendation: only the logo for now, exactly as he asked (minimal, matches his words); extending the warning to the other exits can be a follow-up if he wants it. **Default in force: only the topbar logo warns.** Raised 2026-12-02 (BLU-576).

### Q-032 — Which creative effects join the backlog?

In BLU-428 Ícaro asked to study other creative effects and add them to the backlog, and said he is choosing which ones there. Until he names them, nothing is added. Recommendation: let him pick in BLU-428, then PM adds each as its own `Idea` item in `Later` with the same shape as BMI-100 to BMI-108, nothing cut and nothing promised for v1. **Default in force: no new effect item is created until he names one.** Raised 2026-11-30 (BLU-430).

### Q-001 — Localized URLs for SEO?

Default in force: **detection only** (built in BMI-041). `resolveLocale()` can take a URL source in front of it later.

Options: detection only, or a URL per locale (`/pt-br/`, `hreflang`, prerendered landing pages) so Portuguese pages can rank in Brazil.

Recommendation: decide together with the SEO work before launch (BMI-050), with `seo-specialist` sizing the prerender cost. Nothing in v1 gets harder either way.

### Q-002 — Marketing in Portuguese?

Default in force: **English only**, as the marketing skill says. The app itself is bilingual.

Recommendation: launch in English; once the app has real visits, add Portuguese posts and a Portuguese listing aimed at Brazilian communities, scoped by `marketing-strategist`. Keeps launch effort on one language.

### Q-031 — Does the sister redaction product change D-033's BMI-104 (solid box in this editor)?

Recommendation: no. BMI-104 stays in `Later`; revisit when the sister product (D-052) ships and has real users. **Default in force: BMI-104 stays as it is.** Raised 2026-11-28 (BLU-248).

### Q-030 — Docs and README after the notices were removed (BMI-150)?

BLU-234 (`d45e7d3`) removed the blur notice, the link notice and the "no metadata" line from the UI, but the README and `docs/` still describe them (BMI-079's privacy text, among others). The privacy claims themselves are unchanged; only the wording that points to those notices is stale. Recommendation: one task for PM to fix `docs/`, another for the README. Default in force: **nothing is touched, and no scope is cut.**

### Q-027 — Buy a domain for the MCP (`mcp.<domain>`)?

D-037 says Ícaro wants `mcp.blurmyimage.com` and the same for each tool of the family. A subdomain needs the parent domain, and buying a domain is his decision (D-016, Q-005: the app lives today on a `*.vercel.app` address). PM raises it and decides nothing. Recommendation: wait for the architecture spec (BMI-139): a local package run over stdio needs no domain, and the choice between remote and local changes what is worth buying. Default in force: **no purchase and no domain work.**

### Q-028 — Is the first delivery of the MCP only the spec, or a prototype too?

Asked for by `-aa` as a question for later. Recommendation: the spec first, and a prototype only after the privacy model (BMI-140) is decided, since the prototype's shape (remote or local) follows from it. Default in force: **only the spec.**

### Q-022 — When may the app's URL be public: canonical, sitemap, README, marketing?

D-016 says the URL stays out of the README and marketing until Ícaro says. Meanwhile `index.html` already carries it (`og:url` and `og:image`, on the repository that is public now), and the landing pages need the real host for `canonical` and `sitemap.xml` (decision 3 of `docs/marketing/landing/seo.md`, read through `-75`; PM hasn't read the file). So the URL is already discoverable, and the question is when it stops being a secret to the places that matter.

Recommendation: release it with the go-live, in one step after the merge of PR #2: the first production deploy of the final build, the landing pages (BMI-085) and the README/marketing line, with the canonical and the sitemap built from the same host. Before that nothing changes. Default in force: the URL stays out of the README and marketing, `canonical` and `sitemap.xml` aren't built, and no post cites it.

### Q-020 — What does "overlapping images" mean? (a future spec, blocks nothing)

Ícaro's request mentioned overlapping images and effects (relayed by `-aa`). The effect stack (BMI-128) is about effects; a second image placed over the first is a different, larger feature: a second source texture, a position and scale, a blend. Question for him, for later: what did he mean, a second picture over the first (a sticker, a logo, a pasted patch), or only effects on top of each other? Recommendation: ask when the effect stack comes up, then write its own spec. Default: not in `specs/effect-stack.md`, no item.

### Q-006 — Do the Docker image and server bundle need license notices?

Audit finding C: `dist-server/node.js` bundles hono, `@hono/node-server`, ipaddr.js and undici, and the Dockerfile ships it, but only the client build emits `licenses.md`.

Default in force: **nothing added to v1.** The image is built in CI as an exit path and not published, and a hosted function isn't a distributed copy. The client bundle, which is distributed to browsers, already carries its notices.

Recommendation: before any Docker image is published or pulled by anyone else, add server-bundle notices (the same mechanism, written to `dist-server/`). It's cheap and removes the question. Adding it to v1 is Ícaro's call; say so and it becomes a `Should` item for the server lane.

### Q-005 — Hosted URL

The URL is now `https://blurmyimage.vercel.app` (200), set by Ícaro as the project's main domain on 2026-11-22, per `-aa`; the earlier `https://blur-my-image.vercel.app` answers 307 to it (PM read both with a plain `GET`). The README, the repo website field and the bug form get it only when Ícaro says (D-016). Not blocking.

## Decisions

### D-062 — Mission: finish the whole backlog; BMI-145, BMI-147, BMI-149, BMI-066, BMI-157, BMI-162, BMI-163 and Q-034 are pre-approved (2026-12-07)

**Decision:** Ícaro gave PM a standing mission on 2026-12-07 (BLU-611 comment `211503a0`, direct, from the board): "concluir TODO o backlog do Blur My Image sem perguntas, escolhendo sempre a melhor opção e registrando cada decisão e porquê." He pre-approved **BMI-147, BMI-149, BMI-066, BMI-145 (v1), BMI-157, BMI-163, Q-034 (default: current behavior) and BMI-162**, and set two constraints: merges are the Git agent's (BLU-703 covers the open PRs) and at most two agents run at once. At the end he wants a full report of what ran and which decisions were made.
**Why:** he wants the remaining backlog carried to the end without waiting on him for each step; the pre-approval replaces the usual per-item yes, and the "best option" rule means PM records a `D-###` for each call instead of asking.
**Nothing is cut:** every item keeps its ID and scope. Pre-approval is permission to move and build, not to shrink. Any real scope change still waits for his direct yes.
**Decided by:** Ícaro, directly (BLU-611, `211503a0`, 2026-12-07T16:12:16Z).
**Affects:** BMI-145 (`Done`, PR #70), BMI-154 (`Done`, PR #72, unblocking BMI-156), BMI-156/162/163 (`Ready`), BMI-157 (`Review`, PR #74), Q-034 (closed, default confirmed), `status.md` "Now" and the log.

### D-061 — BMI-154 to BMI-157 are approved and enter the current work as `Ready` (2026-12-05)

**Decision:** Ícaro answered **"sim para tudo"** in BLU-611 on 2026-12-05T04:51:40Z (direct, from the board) to the dispatcher's list that named exactly four items: **BMI-154** (the real Pincel applicator), **BMI-155** ("Blur entire image" as a checkbox), **BMI-156** (the Eraser gets the same three applicators) and **BMI-157** (brush and eraser size up to the full screen width). All four move from `Idea`/`Later` into the current work as `Ready`; this is a direct scope addition by Ícaro, nothing is cut and nothing is deferred. They were already recorded as separate work in D-056; this decision approves them and sets their size, dependencies and order.
**The four items:** BMI-154 (`Should`, `M`, lane ui → Dev UI) the real Pincel: the stroke enters and exits the canvas with a taper and its strength varies with the pointer speed, replacing the `map_to_solid` stand-in; BMI-155 (`Should`, `S`, lane ui → Dev UI) the whole-image action becomes a checkbox that applies the effect on the next click; BMI-156 (`Should`, `M`, lane ui → Dev UI) the Eraser gets Sólido / Pincel / Spray like Blur; BMI-157 (`Should`, `S`, lane ui → Dev UI) the brush and eraser size maximum rises from `MAX_BRUSH = 400` to the full screen width.
**Order and dependencies:** BMI-157 → BMI-155 → BMI-154 → BMI-156. BMI-154 must land before BMI-156, because the Eraser's Pincel reuses the real Pincel engine; until then it behaves like Sólido. BMI-157 and BMI-155 are UI-only and independent; BMI-154 and BMI-156 may touch the engine (`src/engine/history.ts`, `renderer.ts`, possibly `soft-stroke.ts`) and the editor. All four write `src/ui/editor.ts` and/or `src/ui/EditorWorkspace.vue`, so they run one at a time in the ui lane (D-046's two-writer exception needs no shared file; these share files). No team shared-file lock (`package.json`, `pnpm-lock.yaml`, `vite.config.ts`, `playwright.config.ts`, `src/main.ts`, `README.md`) is expected; none of the four needs a new dependency.
**Why:** he asked for each of them in BLU-428 and now approved them as the next editor work; they are real requested work, not ideas to drop.
**Decided by:** Ícaro, directly (BLU-611, "sim para tudo", 2026-12-05T04:51:40Z).
**Affects:** BMI-154 to BMI-157 (`Idea`/`Later` → `Ready`, sizes and dependencies set), D-056 (followed by this decision), `status.md` "Now" and the log. Nothing is `Done` until each merges to `main`.
**Order note (2026-12-07, BLU-693):** the order above (BMI-157 → BMI-155 → BMI-154 → BMI-156) is the plan, not a lock. Ícaro dispatched **BMI-154 first** by explicit request (BLU-693), so BMI-154 is `Review` on PR #72 while BMI-155 and BMI-157 stay `Ready`; BMI-156 is `Blocked` on BMI-154's merge and starts only after that. The dependency (BMI-154 before BMI-156) holds; only the sequence changed, and nothing is cut or deferred. **Update (2026-12-07, BLU-708):** BMI-154 merged as `d00bb34`, so BMI-156 is now `Ready`; BMI-157 is `Review` on PR #74 and BMI-155 is `Ready`.

### D-060 — Confirm before leaving the editor with unsaved work (2026-12-02)

**Decision:** Ícaro asked in the BLU-230 comment of 2026-12-02 (relayed to PM in BLU-576): "Se já tiver trabalho feito em alguma imagem (qualquer alteração > 0) e o usuário clicar na logo da topbar para voltar à home, abrir um popup avisando que o trabalho será perdido: ação padrão = continuar editando (botão principal), ação de sair discreta/oculta para evitar clique acidental. Se só fez upload, sem trabalho, voltar normal." The work is **BMI-161**, a `Should`, `S`, lane ui → Dev UI item, `Ready`: when at least one change is applied (the operation list is not empty) and the user clicks the topbar logo, a dialog warns the work will be lost; the default/primary action continues editing, "leave and discard" is secondary and discreet, and an upload with no changes navigates straight home. `en` and `pt-BR`, with an e2e for both paths.
**Why:** BMI-159 made the topbar logo a link to `/` (D-058); without a guard, a stray click discards painted work. He wants the safe action to be the easy one.
**Nothing is cut:** it adds a guard to an existing navigation; no editor control changes and no existing behavior is removed.
**Open question:** Q-033 (whether other ways out of the editor — the GitHub link, a language switch — also warn). Default in force: only the logo.
**Decided by:** Ícaro, directly (BLU-230 comment of 2026-12-02, relayed via BLU-576).
**Affects:** BMI-161 (`Ready`, lane ui → Dev UI, `Should`, `S`), `status.md` "Now" and the log. Nothing is `Done` until it merges to `main`.

### D-059 — The editor's bottom bar controls are centered under the image (2026-12-02)

**Decision:** Ícaro asked in BLU-551 to center the editor's bottom bar — Undo, Redo, Zoom and Fit — with every control aligned on the vertical centre and the whole group centered horizontally with the image. The work is **BMI-160**, a `Should`, `S`, lane ui → Dev UI item. In `src/ui/EditorWorkspace.vue` the `.bar` gains `justify-content: center` (and an obsolete preview-toggle comment is removed); in `src/ui/ZoomControls.vue` the wrapper's class changes from `stepper` to `zoom-stepper`, because the landing's global `.stepper` applied `margin-bottom: var(--space-6)` and pushed the group off the vertical axis; `e2e/editor-layout.spec.ts` gets a test that the content centre is within 1 px of the canvas centre and that undo/redo and the five zoom controls share one Y centre, across phone, tablet and desktop.
**Why:** before this the bar hugged the left edge, misaligned with the centered image; he wants it to read as one group under the canvas.
**Nothing is cut:** it is layout and one e2e test only; no control is removed and no behavior changes.
**Decided by:** Ícaro, directly (BLU-551).
**Affects:** BMI-160 (`Done`, lane ui → Dev UI, `Should`, `S`), `status.md` "Now" and the log. The code was committed as `d4c9afaa` on `feat/blu-551-buttons`; PR #59 was merged by Ícaro as squash `f7c1e3a` on 2026-12-02 (BLU-569).

### D-058 — The editor topbar logo is a link to the home page (2026-12-02)

**Decision:** Ícaro asked in BLU-429: "Na nossa topbar a logo deve ser link para a home/pagina inicial do blur my image". The logo in the editor's topbar (`src/ui/EditorHeader.vue`) becomes a link to the home page (`/`): it changes from `<div class="logo" role="img" aria-label="Blur My Image" />` to `<a class="logo" href="/" aria-label="Blur My Image" />`, keeping the visual, the theme-following mask and the layout. It is **BMI-159**, a `Should`, `S`, lane ui → Dev UI item. A navigation e2e test clicks the logo and checks the return to `/`.
**The touch target:** the Revisor approved an extra, `@media (pointer: coarse) { .logo { min-height: 44px; } }`, so the logo link is at least 44 px tall on touch devices. It is approved and non-blocking.
**Why:** the logo is the standard way back to the start of the site, and before this it was a non-interactive image.
**Nothing is cut:** it is a link and a test only; the topbar's other controls (theme, language, GitHub) and the rest of the editor keep working as they are.
**Decided by:** Ícaro, directly (BLU-429).
**Affects:** new BMI-159 (`Review`, lane ui → Dev UI, `Should`, `S`), `status.md` "Now" and the log. The code is committed as `035ff45` on `feat/topbar-logo-link`, PR #58; `Done` only after Ícaro merges it to `main`.

### D-057 — Thumbnails on the three "What people hide with it" case links are approved as an intentional exception to the brand no-images rule (2026-12-01)

**Decision:** Ícaro approved adding a thumbnail image to each of the three items in the home section "What people hide with it" (`index.html`, `#what-people-hide`). The work becomes **BMI-158**, a `Should`, `S`, lane ui → Dev UI item, `Ready`: one thumbnail per case link (a name or email in a screenshot, a license plate, a face in a photo), brand-consistent and optimized WebP, `loading="lazy"` with `width`/`height` and a meaningful `alt`, readable at a small size. The three items stay text links; each gains one image. Nothing else in the section changes.
**Why:** today each item is only a text link (`<li><h3><a>…</a></h3><p>…</p></li>`). The earlier diagnosis proved nothing is broken: the section is text by design and the real effect images load fine. He wants a thumbnail per case to show what each link is about.
**The exception:** `brand/home-direction.md` says "No images except the three effect demos". This is a deliberate, approved exception, limited to these three thumbnails. The rule otherwise stands; no other image is added to the home, and the brand file is not edited.
**Decided by:** Ícaro, directly (BLU-426 confirmation `60f58ec7`, accepted 2026-12-01).
**Affects:** new BMI-158 (`Ready`, lane ui → Dev UI, `Should`, `S`), `status.md` "Now" and the log.

### D-056 — The deferred parts of the editor menu request stay as separate items; nothing is cut (2026-11-30)

**Decision:** Ícaro named four parts of the editor menu request as separate work, and each becomes its own backlog item instead of being folded into the reorganization (BMI-153): **BMI-154** the real Pincel applicator (the stroke enters and exits and varies with mouse speed), **BMI-155** "Blur entire image" as a checkbox that applies on the next click, **BMI-156** the same three applicators on the Eraser, and **BMI-157** brush and eraser size up to the full screen width. All four are `Should`, size TBD, status `Idea` in `Later`, to be groomed before they become `Ready`.
**Why:** he asked for each of them, so they are real requested work, not ideas to drop. Making them separate items keeps BMI-153 a single, shippable presentation change and keeps every one of these visible.
**Nothing is cut:** every part he named is recorded. Until each ships, BMI-153 keeps today's behavior: the Pincel box is enabled and behaves like Sólido (`map_to_solid`) until the real Pincel engine (BMI-154), the "Blur entire image" button keeps working, the Eraser stays as it is, and the size maximum stays `MAX_BRUSH = 400`. (Corrected 2026-12-02, BLU-555: the earlier text said Pincel was disabled with a "coming soon" hint, which the shipped code on PR #55 contradicts — the three applicators `solid`, `brush` and `spray` are all selectable, and `brush` maps to the same solid stroke as `solid`.)
**Decided by:** Ícaro, directly (BLU-428, 2026-11-30), relayed to PM for registration in BLU-430.
**Affects:** new BMI-154 to BMI-157 (`Idea`, `Later`), BMI-153's criteria 4, 6 and 7, `status.md`.
**Followed by D-061 (2026-12-05):** Ícaro approved all four in BLU-611 ("sim para tudo"); they are now `Ready` in the current work, with size, dependencies and order set there. Nothing is cut.
**The Pincel mechanism (clarified 2026-12-07, BLU-693):** `map_to_solid` was only the stand-in that BMI-153 shipped. The real Pincel (BMI-154) uses **speed-based strength** (slower movement lays down more effect) and a **taper at the stroke's start and end**, not a solid round mask. BMI-154 merged as `d00bb34` (PR #72, 2026-12-07), so the real Pincel replaces `map_to_solid` on `main`.

### D-055 — The editor menu is reorganized: two tools, a separator, an Effect section and the applicator boxes (2026-11-30)

**Decision:** On his direct request in BLU-428 on 2026-11-30, the editor menu is reorganized as **BMI-153**, a `Should`, `M`, lane ui → Dev UI item, `Ready`. The "APLICAR" caption is removed and Blur and Eraser become the two top tools; a visible separator line follows them; the "EFEITO" section (Gaussian / Pixelate / Motion, angle only on Motion) sits below the separator; and inside Blur, above the intensity, three horizontal applicator boxes appear — Sólido (today's brush), Pincel (enabled, behaving like Sólido via `map_to_solid` until the real Pincel engine, BMI-154) and Spray (today's spray). The intensity moves into the Blur group. The brush size control and undo/redo stay reachable, and the "Blur entire image" button keeps working until BMI-155 changes it.
**Why:** he wants the panel to read as two clear tools with the applicators and the effect in their own places, instead of today's mixed layout across `ToolControls.vue` and `EffectControls.vue`.
**Nothing is cut:** it is presentation only; no engine behavior changes, the export equals the preview, and every control is kept. The parts he named as separate work are BMI-154 to BMI-157 (D-056).
**Decided by:** Ícaro, directly (BLU-428, 2026-11-30), relayed to PM for registration in BLU-430.
**Affects:** new BMI-153 (`Ready`, lane ui → Dev UI, `Should`, `M`), BMI-154 to BMI-157 (D-056), `status.md` "Now" and the log.

### D-054 — The spray tool (soft radial-gradient mask) is approved and enters current work; the softness slider is in scope now (2026-11-30)

**Decision:** Ícaro approved the spray-brush plan (plan revision 2 on BLU-390) and it enters the current work as **BMI-152**, a `Should`, `M`, lane ui → Dev UI item. The spray is a third tool next to Brush and Eraser that applies the current effect through a soft radial-gradient alpha mask: full in the centre, fading to zero at the edge. It is deterministic, so the full-resolution export equals the preview. The softness slider is part of this delivery, not deferred.
**His answers (BLU-390, 2026-11-30):** D1, approve the plan. D2, the airbrush is a soft radial-gradient mask, not random particle scatter. D3, add the adjustable softness slider now; it is in scope, not deferred.
**Why:** he asked for a spray whose effect fades towards the edge instead of a flat, hard-edged patch, and he chose the radial gradient and the adjustable softness.
**Nothing is cut:** every criterion of the approved plan is kept, in BMI-152. The eraser stays as it is and no new effect is added, exactly as the approved plan's non-goals say.
**Decided by:** Ícaro, directly (BLU-390, 2026-11-30).
**Affects:** new BMI-152 (`Ready`, lane ui → Dev UI, `Should`, `M`), `status.md` "Now" and the log.

### D-053 — The editor zoom (BMI-129) moves from after v1 into the current work, on Ícaro's direct request; nothing is cut (2026-11-30)

**Decision:** On his direct request in BLU-389 on 2026-11-30, the editor zoom (**BMI-129**) moves from "after v1" (D-043 point 3) into the current work now. This is exactly BMI-129; the order is the only thing that changes, and the change comes from Ícaro himself.
**Scope he asked for:** a `+` and a `−` control next to the undo and redo arrows; the zoom must not make the image grow past the monitor, so the viewport stays fixed and the user pans with Space+drag or with scrollbars; and the keyboard scheme, given the browser's own Ctrl+wheel zoom. He also asked which keyboard commands to use. The scheme in force, which holds if he does not answer: bare keys `+`/`=`/`-`/`_`/`0`/`1` only while the canvas has focus (never Ctrl/Cmd, which the browser reserves for page zoom), a plain wheel over the canvas to zoom, and Space held to pan. A different scheme would be one adjustment round before the merge, not a cut.
**Nothing is cut:** every existing item, criterion and control stays. D-043's "after v1" placement of BMI-129 is superseded for this item only; BMI-127 (preview) stays after v1 as D-043 left it.
**Why:** Ícaro asked for the zoom directly; it is what he wants in the editor now, not a scope reduction or an addition.
**Decided by:** Ícaro, directly (BLU-389, 2026-11-30).
**Affects:** BMI-129 (`Later` / `Idea` → `Ready`; lane ui → Dev UI; `Should`), D-043 point 3 (superseded for BMI-129 only), the engineering criteria on BLU-391, `status.md` "Now" and the log.

### D-052 — A sister open-source product does the redaction; the "Blur is not redaction" section will link to it; BMI-104 stays as it is (2026-11-28)

Ícaro asked in BLU-245 for a **separate open-source product, in its own Vercel application**, that protects confidential information in images: it recognizes passwords, keys and text that must be hidden and covers it with a bar (several cover types). It is outside this repo and this editor's scope; BLU-245 tracks building it.
**What changes here:** the home's section `## Blur is not redaction` (`docs/marketing/landing/home.md`) today tells the reader to use a solid box in another editor. When the sister product has a name and a public URL, that section points to it (BMI-151). The FAQ "Can blurred text be read?" points to it too, if the Copywriter finds that it fits; that is a copy call, not new scope.

**Condition met (2026-12-04):** Ícaro gave the name and the public URL — **shotmask**, https://shotmask.vercel.app/ (PM read HTTP 200) — so BMI-151 leaves `Blocked` and becomes `Ready`. Marketing writes the link first; the ui step waits for BMI-149's merge (BLU-613) because both write `index.html`. Nothing is cut.
**Done (2026-12-07):** the section and the FAQ now point to shotmask in `en` and `pt-BR` on `main`. The copy landed in PR #66 (`614932e`, `docs/marketing/landing/home.md`) and the `index.html` change in PR #69 (`255cece0a7aef758daa408297a20c45d54a18b11`, merged by Ícaro at 2026-12-07T10:11:41Z); the production home carries the link. BMI-151 is `Done`.
**What does not change:** BMI-104 (a solid box in this editor) stays in `Later` exactly as D-033 left it. No status change, nothing cut. The sister product is a different product; it does not replace BMI-104 and does not remove it.
**Open, with default (Q-031):** does the sister product make BMI-104 unnecessary? Recommendation: no, keep BMI-104 in `Later` and revisit when the sister product ships. **Default in force: BMI-104 stays as is.** Ícaro overrides by saying so.
**Why:** Ícaro's direction; the section should send readers to a tool that really hides text instead of to "another editor".
**Decided by:** Ícaro, directly (BLU-245), relayed to PM in BLU-248.
**Affects:** BMI-151 (new; `Blocked` → `Ready` on 2026-12-04 once the name and URL arrived), BMI-104 (relation noted, no change), `home.md` section "Blur is not redaction" (the link is written now, marketing first, then ui).

### D-051 — The privacy section of the home is shortened and the full check gets its own page (2026-11-28)

**Decision:** Ícaro asked (BLU-237) that "What stays on your device" be short on the home and that the full step-by-step test, with results and what works or not, move to its own page. Nothing is removed; the content moves. Recorded as BMI-149.
**Why:** the section was long for a home; the full check is for those who want to verify.
**Decided by:** Ícaro, directly (BLU-237), recorded from BLU-243.
**Affects:** BMI-149 (new), BMI-147 (same section, D-049 wording; order set in BMI-149), BMI-099 (the page's build), BMI-148 (`index.html`).

### D-050 — Section 3 of the home becomes three collapsible cells (2026-11-28)

**Decision:** Ícaro asked (BLU-235) that section 3 ("Blur part of an image in three steps") be three cells, each with a short summary and a "Read more" disclosure, with no repeated title. Presentation only; nothing is removed, the full text stays and opens on "Read more".
**Why:** the section read as long and repeated its heading; summaries make the home scan faster.
**Decided by:** Ícaro, directly (BLU-235), recorded from BLU-239.
**Affects:** BMI-097 section 3 criterion (and BMI-148's home). Order: BLU-236 (copy, en and pt-BR) first, then the UI task, a child of BLU-235. Both locales must carry the new strings.

### D-049 — Analytics enters; the privacy text says what is true (2026-11-28)

**Decision:** Ícaro, directly in BLU-21 on 2026-11-28: the product needs analytics (Vercel Web Analytics, PR #35) to know how the tool is used. Page views are not sensitive data. What never leaves the browser is the image and what was done with it. His suggested line: "Seu trabalho não sai do navegador. Suas imagens continuam privadas." (en draft: "Your work stays in your browser. Your images stay private.", for `copywriter` and his reading of the `pt-BR`.)
Honest wording that follows: images and edits stay on the device; the hosted site counts anonymous usage statistics (page views, and speed if Speed Insights is built); nothing about the image, its name or its URL is sent. The README's "No analytics cookies, no tracking pixels" stays only if Vercel's documentation or a preview test confirms it. "No tracking", "no analytics", "we collect nothing" and "no data leaves your device" are banned about the hosted site. "Image files you open, drop or paste never leave your device" stays true and stays.
**Answered 2026-11-28 (BLU-229, direct):** (1) analytics stays **hosted site only**, as D-029 says: nothing changes in D-029, BMI-082 or the privacy e2e. (2) The `pt-BR` line: he left it to PM ("what do you think, can it improve? if not, keep"). PM keeps his sentence and adds the honest half, because the sentence alone says nothing about the count: **pt-BR** "Seu trabalho não sai do navegador. Suas imagens continuam privadas. Só contamos visitas, de forma anônima." **en** "Your work stays in your browser. Your images stay private. We only count visits, anonymously." The link exception stays in the link notice. Applies to the hosted site's notice; clones and Docker carry no count line.
**Why:** he needs usage numbers; the old texts promised more than the hosted site now does.
**Decided by:** Ícaro, directly (BLU-21), relayed in BLU-229.
**Affects:** supersedes nothing in D-029 (hosted-only, off by default, Docker and clones free of it) except where PR #35 differs; PR #35 must follow D-029 (hosted only, off by default); if it installs for every build, it needs changes. BMI-082, new BMI-147 (text and privacy policy). The text inventory is in BMI-147.
**Applied 2026-11-29:** PR #35 (`eea1e5c`) merged and shipped in `v0.5.0`; it follows D-029: `vite.config.ts` gates `@vercel/analytics` behind `VERCEL_ENV === "production"`, so clones, `pnpm build` and the Docker image carry no analytics. BMI-082 is `Done`; BMI-147 carries the remaining wording and the privacy policy.

### D-048 — PR #27 merged with the Firefox and WebKit job red; the failure on `main` becomes an open question (2026-11-27)

**Decision**, PM's bookkeeping in BLU-216 (from BLU-21), open to Ícaro's veto. Ícaro merged PR #27 (`6c4968c`) with `E2E (Firefox, WebKit)` failing, which carried BMI-097 and BMI-098 to `main`; PM marks both `Done` because the code is merged and the Definition of Done's merge condition holds, and states in the items and in `status.md` ("Blocked" 24) that the e2e job is red on `main`. PR #29 (stacked) and PR #28 are recorded with the SHAs above; PR #30 stays pending until `v0.4.0` exists.
**Why:** status follows the code on `main`, and hiding a red job would make the log untrue.
**Decided by:** PM; the merge itself is Ícaro's.
**Affects:** BMI-097, BMI-098, `status.md` "Blocked" 24, BMI-099's start.

### D-047 — The JavaScript budget is raised to 50 kB initial and 199 kB total for the editor's layout; Q-029 closed (2026-11-24)

**Decision**, Ícaro's, directly: on the question card "Bundle budget for the editor layout (BMI-098)" in BLU-154 (interaction `70f5ca0e`), he chose **"Raise to 50 kB initial / 199 kB total"** (the recommended option), resolved by him on the board at 06:04:48Z. PM read the card and its answer through the Paperclip API (BLU-168). The card's question, Dev UI's: *"The editor built to the Designer's spec, with its top row (logo, theme, language, GitHub), puts the initial JS at 49.22 kB (limit 45) and the total at 198.58 kB (limit 195); before it was 44.84 and 194.19. The logo alone is about 2.1 kB. No control or icon was dropped."* The other options were to drop the repeated logo from the editor's row and keep the limits near today's, or lazy chunks for the editor and its header with a total near 202 kB.
**How it is carried out:** the two `limit` values of the `size-limit` entries in `package.json` become `50 kB` ("Initial JS") and `199 kB` ("All JS except the WebP encoder") in BMI-098's change (Dev UI, BLU-154, 06:11:20Z, on `feat/editor-layout`). After the card Dev UI drew the editor's logo from a static file (`public/logo-horizontal.svg`) instead of a path in the JS, and reports `pnpm size` green at **47.15 of 50 kB initial and 196.51 of 199 kB total**, with `pnpm check`, 330 unit tests, the build and 122 Chromium e2e passing (PM didn't rerun them). `docs/quality.md` "Performance" gets the new limits and the reason in BMI-098's change too, next to `package.json`, so it never disagrees with the limits CI applies. The limits change on `main` when BMI-098's PR merges; until then `main` keeps 45 and 195 kB.
**Why:** the editor's layout Ícaro asked for (D-045: icons, the tool rail, the right panel, the top row) doesn't fit 45 kB with every control kept, and the lazy chunk was measured twice: no gain the first time (46.73 vs 46.67), and with the top row 47.45 vs 49.22, still over 45 and with a total near 202 kB; Ícaro chose the simple build. The new limits sit about 2.5 to 3 kB above the measured sizes, so later growth is still a decision.
**Decided by:** Ícaro, directly on the card. Nothing is cut: every control and icon of BMI-098 stays.
**Resolves Q-029**, kept here for the record:

**Q-029 — The initial JavaScript budget has 0.17 kB left: what happens when the landing's editor needs more?**

After BMI-144 the initial JS (`dist/assets/index-*.js`, the `size-limit` entry "Initial JS" in `package.json`) is 44.83 of 45 kB, per the Orquestrador's gate (BLU-103; PM didn't rerun it). BMI-097's copy is static HTML and doesn't count, but BMI-098 (the editor's layout) and BMI-099 (the pages) add Vue markup that likely does. BMI-144's rule is already in their criteria: the worker stops at the limit and brings the measured numbers; no control or section is dropped to fit.

Recommendation: the worker first measures what moving the editor's panels into the lazy chunk (the one that already loads the engine after an image arrives) saves, since a visitor without an image doesn't need them; if that is not enough, raise "Initial JS" to the measured size plus 2 kB, in the same PR, with the numbers in its description. Default in force: **the budget stays at 45 kB**, and an item that doesn't fit stops as `Blocked` on this question with its numbers. Nothing is cut either way.

**BMI-098's numbers (2026-11-24, Dev UI in BLU-154, 05:54:57Z; PM didn't rerun them):** with the Designer's spec and the 17 v1 icons, `pnpm size` is red: **initial 46.67 kB (limit 45), total 196.03 kB (limit 195)**, against a baseline of 44.84 / 194.19 (brotli). The lazy chunk this question recommended trying first was measured and doesn't help any more: with the editor in a lazy chunk the real initial load is 46.73 kB and the total 198.36 kB, because the shared Vue chunk and the icons the always-present link field uses land in the first load anyway. Dev UI also found that the `dist/assets/index-*.js` glob under-counts the real initial load (it leaves out the preload helper, about 0.7 kB on the baseline) and would read 3.5 kB once Vue splits into a shared chunk. Recommendation for BMI-098: keep the simple build and raise the limits in `package.json` to **47 kB initial and 197 kB total**, in BMI-098's PR, with the numbers in its description. Default while he hasn't answered: **the editor doesn't merge**, and no control or icon is removed to fit. It is `status.md` "Blocked" 21.

After this decision, BMI-099 (the pages) keeps its own budget criterion: if it doesn't fit 50 / 199, its worker stops with the numbers and the budget comes back to Ícaro.

**Affects:** `package.json` (`size-limit`) and `docs/quality.md` "Performance", both in BMI-098's change; BMI-098 (its budget criterion is met by the new limits), BMI-099 (its budget criterion now measures against 50 / 199), `status.md` "Blocked" 16 and 21.

**Update (2026-12-07, BLU-693):** the "All JS except the WebP encoder" limit rises from **201 to 202 kB** (the "Initial JS" limit stays 51 kB) in `package.json` on the BMI-154 branch (`8affaab`, PR #72), to fit the real Pincel engine. Ícaro approved the bump on card `51206050` (relayed via the Orquestrador in BLU-693). This is the same kind of measured, approved budget change as the original decision; nothing is dropped to fit. BMI-154's and BMI-156's gate criteria now cite 51 / 202 kB.

**Update (2026-12-14, BLU-763):** the "Initial JS" limit rises from **51 to 52 kB** in `package.json` on the BMI-155 branch (PR #80): the checkbox change measured 51003 B against the 51000 B limit. Ícaro approved the bump in chat ("Aprovados 52 kb"). Same kind of measured, approved change as the original decision; nothing is dropped to fit. The "All JS except the WebP encoder" limit is unchanged.

**Update (2026-12-22):** the "All JS except the WebP encoder" limit rises from **206 to 215 kB** in `package.json`. Ícaro chose 215 kB in chat, after being shown the measured size and the options 206, 215 and 250 kB (he first proposed 250). `pnpm size` on `main` (`1648336`) measures **205.36 kB** against 206 kB, so the headroom was 0.64 kB. The 206 kB value was set on 2026-12-08 by `chore(deps): bump the npm-minor-patch group with 9 updates` (#68), which raised the total from 202 to 206 kB inside a Dependabot change; no approval for that step is recorded, and `status.md` still said 202 kB. 215 kB leaves about 9.6 kB (about 4.7%) above the measured size, so a routine dependency bump no longer fails CI, while growth of any real size is still a decision. Which dependency cost the extra kilobytes was not measured. Nothing is dropped to fit. The "Initial JS" limit is unchanged at 52 kB.

### D-046 — Parallel work: two code writers in the ui lane, and the builds don't wait for Ícaro's review of the renders (2026-11-24)

**Direction**, Ícaro's, in BLU-21 at 05:30:35Z, read there by PM (BLU-160): *"Isso e pense como pode ser feito trabalho paralelo pra concluirmos mais rapido com subagentes! Talvez estamos precisando de mais "braços"? novos agentes de pura execução?"* ("That, and think about how the work can run in parallel so we finish faster with subagents! Maybe we need more 'arms'? New pure-execution agents?")
**Decision**, the Orquestrador's way of carrying it out, relayed (BLU-21 at 05:32:09Z, BLU-152 at 05:31:54Z), open to Ícaro's veto:
(1) **D-039 point (1), "one writing agent at a time", is relaxed for the ui lane.** Two code writers may work at once in the ui lane when each has its own worktree and branch and they share no file. The first pair: the home's redesign on PR #27 (BMI-097, BLU-157: `index.html` and `src/ui/landing.css`) and the editor's layout (BMI-098, BLU-154: the editor's components, worktree `.local/wt/editor`, branch `feat/editor-layout` stacked on PR #27). Two items that need the same file still go one after the other. The rest of D-039 stays: each item on its own branch and PR, the Orquestrador's gate and the Revisor before a commit, commits only by the Git agent. The quality lane keeps one writer at a time; the marketing lane already runs in parallel (D-041).
(2) **The builds run in parallel with Ícaro's review of the renders.** Dev UI builds the home (BLU-157) and the editor (BLU-154) from the Designer's documented defaults (`brand/home-direction.md`, `brand/editor-direction.md`) without waiting for his approval; the Orquestrador shows him the renders at the same time, and what he asks for becomes adjustments on the same item before the merge. This replaces the order of D-045 "How it is carried out". What he approves stays his: the home's identity and the logo comparison (BMI-097's criteria) and the `pt-BR` of new labels (BMI-098's) are still read by him before the merge.
(3) **No new agent for now:** each agent already runs up to 20 tasks at once (per the Orquestrador), so the Designer drew the home and the editor together. A separate pure-execution agent is offered to him if he still wants one, or if review becomes the bottleneck.
**Why:** what held the work back was the one-writer rule and steps waiting on each other without need (Dev UI waiting for the Designer, the builds waiting for the renders), not the number of agents.
**Decided by:** Ícaro's direction, directly in BLU-21; the mechanism is the Orquestrador's, relayed. This changes the order of work only: no item, criterion or control leaves scope.
**Affects:** D-039 point (1), D-044 point (5) (the queue's "one writing agent at a time"), D-045 "How it is carried out", BMI-097 and BMI-098 (their "Order of work" notes), `status.md` "Now" and "Blocked" 19.

### D-045 — Ícaro's feedback: the home is redesigned before PR #27 merges, and the editor gets icons and the reference's layout (2026-11-24)

**Decision**, Ícaro's, from his two comments in BLU-21, read there by PM (BLU-152):
(1) **The home (BMI-097), 05:21:15Z**, after looking at PR #27's build: *"Está bom só está uma merda. Sem espaçamento adequado responsivo entre dispositivos, genérico de ia (verifique slop e esign slops de ai), sem nenhuma personalização e identidade, mas cores e fonte tá bacana! A logo tbm =D tá no caminho mas precisa de ficar muito mais parecido com a referência."* The home needs responsive spacing across devices, loses its generic AI look (an audit of visual and text slop), gets an identity of its own, and the logo gets much closer to the reference in `brand/source/`. The colors (BMI-096) and the font stay.
(2) **The editor (BMI-098), 05:26:48Z**, with a picture of the editor in his mockup: *"muitos icones ao inves de texto, pros botões, pros efeitos, pras opções, brush, eraser, do undo, posicionamento dos cards de seleção de ferramentas, como no nosso design de referencia!!!"* Icons in place of words for the buttons, the effects, the options, the tools and undo, and the tool-selection cards placed as in the reference: a column of cards on the left, undo and redo under the image, the intensity and a wide Download on the right.
**How it is carried out** (the Orquestrador's dispatch, relayed, open to Ícaro's veto): the Designer rebuilds the logo, writes the slop audit and `brand/home-direction.md` and renders the home at 390, 820 and 1366 px (BLU-149), and draws the editor's icon set and layout with renders (BLU-151). **Changed by D-046 (Ícaro's 05:30Z comment):** Dev UI builds the home (BLU-157) and the editor (BLU-154) in parallel with Ícaro's review of the renders, from the Designer's documented defaults, and his comments on the renders become adjustments on the same item before the merge; the renders no longer gate the builds. The home's redesign is built on PR #27 before it merges; that is the default, and Ícaro may choose to merge PR #27 first and take the redesign as a follow-up PR on BMI-097. BMI-098 moves from `Ready` to `In progress`.
**What still holds:** every existing criterion of BMI-097 and BMI-098. D-043: no zoom in v1 (BMI-129), so the reference's magnifiers and "100%" aren't built; the intensity stays 1 to 100 and is never shown in px, so the reference's "12 px" isn't either. Every control of the app stays, including those the reference doesn't show (Motion and its angle, Blur entire image, the format, the brush size). BMI-084's copy stays: no sentence leaves the home without Ícaro's yes, and a text finding of the audit comes back to him as a proposal. **Nothing is cut.**
**PM's readings, open to his veto:** "icons instead of words" allows the short label under each tool card that his reference shows, and every icon-only control keeps an accessible name and a tooltip in `en` and `pt-BR`; the existing BMI-098 criterion "the effects go in the panel" now also allows the effects in the left column, as the reference places Pixelate and Blur; the icon set may be drawn or taken from a maintained library, by the Designer's proposal with its byte cost (CLAUDE.md principle 5). If either item grows to `L`, PM proposes a split to Ícaro before it changes.
**Why:** Ícaro reviewed the first build of the home and his reference for the editor, and asked for both.
**Decided by:** Ícaro, directly in BLU-21. The order of work and the PR #27 default are the Orquestrador's, relayed.
**Affects:** BMI-097 (acceptance notes, still `In progress`, PR #27), BMI-098 (acceptance notes, `Ready` → `In progress`), BMI-099 (built after them, on the same layout), Q-029 (icons and the new layout add bytes), `status.md` "Now" and "Blocked".
**Followed by D-046 (2026-11-24, Ícaro's direction):** the builds run in parallel with his review of the renders, and the ui lane has two code writers at once.

### D-044 — The Docker filter's gap becomes BMI-095; BMI-085 is split in five; BMI-078 is groomed; the queue after BMI-144 (2026-11-24)

**Decision**, PM's, in BLU-107 (from BLU-21, dispatched by the Orquestrador). PM read PRs #16, #17, #18 and #19 with `gh`, the code on `main` at `88728f5`, and the Revisor's verdicts in BLU-96 and BLU-103 on the Paperclip board.
(1) **BMI-093 and BMI-144 are `Done`** (`42ee42a`, PR #17; `98870a4`, PR #18); each criterion checked in the item. No before-and-after screenshot was attached to PR #18, and Ícaro didn't ask for one; the visual items groomed today ask for screenshots in their PR.
(2) **BMI-095, new, `Should`, v1, quality lane.** The Revisor's finding 1 on BMI-093 (BLU-96): the Docker job's PR filter covers only `Dockerfile` and `.dockerignore`, while the build reads `package.json`, `pnpm-lock.yaml` and `pnpm-workspace.yaml`; with the pre-existing finding 5 (the `docs/hosting.md` sketch leaves out `pnpm-workspace.yaml`). The Orquestrador put it to Ícaro with "a new item" as the default and he didn't answer, so the default holds as **relayed** and stays open to his veto. It sits in v1 because it completes BMI-093's criterion 3 (the image proven before the merge) rather than adding a feature, and it goes first in the code queue because BMI-066 (from 2026-11-28) changes `pnpm-workspace.yaml`.
(3) **BMI-085 is split** along the cuts it named: BMI-096 (the kit's palette in both themes, `S`), BMI-097 (the home's static copy and sections 1 to 4, `M`), BMI-098 (the editor's layout, `M`), BMI-099 (the three use-case pages, `M`), and BMI-085 itself keeps what needs the public host (canonical and `og:url` per page, `sitemap.xml`, the `WebApplication` block, the deployed JSON-LD and Core Web Vitals, `S`), `Blocked` on Q-022, whose default builds no canonical and no sitemap. Every criterion is kept; the mapping table is in BMI-085's details. Two criteria were added, not removed: the Revisor's nit 3 on BMI-144 (BLU-100: the live `prefers-color-scheme` listener sits in `ThemeSelect.vue`, so the theme stops following the system wherever the header isn't mounted) in BMI-098 and BMI-099, and BMI-084's carried condition (run "Check it yourself" on a deployed build before it goes out) in BMI-097, met on the PR's Vercel preview because the merge is the go-live.
(4) **BMI-078 is `Ready`:** the Designer (marketing lane) renders the new OG image from `og.html`, and Dev UI puts the icons and the image in `public/` and the tags in `index.html`, in one PR. A `favicon.ico` and a web app manifest are not added; the worker may propose them, and PM takes them to Ícaro.
(5) **The code queue after BMI-144** (one writing agent at a time, D-039): 9 BMI-095, 10 BMI-096, 11 BMI-078, 12 BMI-097, 13 BMI-098, 14 BMI-099, then BMI-085 when Q-022 is answered. BMI-066 still takes the next free slot from 2026-11-28, ahead of any `Should`. BMI-078 sits between BMI-096 and BMI-097 because it and BMI-097 both write `index.html`. The Designer's render for BMI-078 starts now in the marketing lane (D-041 point 1).
(6) **Q-029 opened:** the initial JS has 0.17 kB left, which BMI-098 and BMI-099 will likely pass.
**Why:** the code queue had nothing `Ready` until BMI-066; BMI-085 was `L` and its inputs (BMI-084's copy, BMI-144, the mockup) are in.
**Decided by:** PM, from facts read with `gh` and `git`. Point (2) rests on a default relayed by the Orquestrador, not a direct answer from Ícaro. The order in (5) and the split in (3) are open to his veto. Nothing cut: every criterion of BMI-085 sits in one of the five items, and every item keeps its milestone and priority.
**Affects:** BMI-078, BMI-085, BMI-093, BMI-095 (new), BMI-096 to BMI-099 (new), BMI-144, Q-022 (now blocks only BMI-085's last piece), Q-029 (new), `status.md` "Now", "Next" and "Blocked".

### D-043 — Ícaro's mockup is BMI-085's visual reference; preview and zoom come after v1; section 4 "Use it your way" has three cards (2026-11-23)

**Decision**, Ícaro's own words in BLU-21: his comment at 22:23:22Z on 2026-11-23 with the three images of the mockup he generated from the `prompt-ui-landing` prompt, and his answers to a question card there, resolved by him (human only) at 22:30:52Z. PM read the comment, the card and its result, not a relay. The options he picked: `preview: after`, `zoom: after`, `mcp: spec`, `cards: shortcuts, issues`. The images and a summary are in `.local/landing-mockup/` (git-ignored) and in the `mockup-feedback` document of BLU-21.
(1) **The mockup is BMI-085's visual reference**, which ends the wait of D-041 point (3). In his words: "Seção 1 e 2 tá bem bom nessa imagem". Section 1 is the hero: the big logo, a supporting line, the drop zone and the link field. Section 2 is four cards: Private by design, Fast and simple, Works with any image, Free and open source. **Section 3, "How it works", becomes a stepper**, Paste > Blur > Download: "Separados e demonstrando com facilidade". In the editor he liked "o menu lateral. Do blur intensity com download logo abaixo. Com arrows": the side menu of tools, the right panel with the intensity and the Download right below it, and the undo and redo arrows.
(2) **BMI-127, the preview toggle, stays after v1** (D-031 confirmed). He asked for it ("Só faltou o toogle de preview ou sem preview by default"): off or on, and in preview the image is cut in half, before and after, with the intensity and the Download above the two halves. To the card's question whether it moves into v1 with the landing, he answered "Não, continua depois da v1 (o mockup fica com o espaço reservado)". So BMI-085's editor layout reserves the place of the toggle, and his description goes into `specs/preview-modes.md`.
(3) **Zoom in the editor is a new item after v1, BMI-129**, next to BMI-127. He liked the mockup's zoom ("Com arrows e zoom"); the app has none today (PM grepped `src/` on `main`, `05645f8`: the only "zoom" is a comment in `src/engine/intensity.ts`). To the card's question he answered "Depois da v1". So BMI-085 builds no zoom control, and the mockup's magnifiers and "100%" don't go into v1's editor.
(4) **Section 4, "Use it your way", has three cards:**
- **The MCP**, "by design, from devs to devs": visible now and marked as in development, linking to the public spec on GitHub, `docs/product/specs/mcp-for-agents.md` (on `main` since `b585016`). The link becomes the MCP's page when that page exists (E10, Q-027). His answer: "Card visível com 'em desenvolvimento', linkando a spec pública no GitHub; vira link da página do MCP quando ela existir". The card makes no privacy promise for the MCP and nothing of the MCP's promise mixes with the app's (D-037, BMI-140). `specs/mcp-for-agents.md` said in its non-goals that nothing about the MCP goes on the landing before the MCP's privacy statement exists; the Copywriter raised the conflict in BLU-66 and PM aligned the spec with this choice (BLU-73): until that statement exists, the card may carry his line and say only that the MCP is in development and not available yet and that the page's privacy notes cover the web app only, with the link; it states no tool, input type, date or privacy rule for the MCP. Nothing else about the MCP goes on the landing or in the README before the statement.
- **Keyboard shortcuts**, from the README's table (`B`, `E`, `[` and `]`, `Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, `Ctrl/Cmd+V`) and its note that the single keys work while the image has focus.
- **Ask for a feature or report a bug on GitHub**, through the repository's issue forms (`.github/ISSUE_TEMPLATE/`, a bug form and a feature form).
The other two options of the card (run your own copy with Docker, bring your language) were not chosen; they were only suggestions for the cards, so nothing is cut.
(5) **The port keeps every control of the app.** The mockup doesn't show Motion (with its angle), Blur entire image or the choice of format; they stay, as do the brush size, the eraser, the redaction warning shown with every effect (D-034), the notice under the link field (BMI-079), the large-image notice (BMI-015), the language picker and the theme toggle (BMI-144). The side menu may group the tools (Brush, Eraser, Blur entire image) and the effects go in the panel. **The mockup's sentences that promise too much are replaced by the approved copy:** "forever", "No limits", "No files are uploaded" without the exception for links, "sensitive information" and "Remove personal data", "select the area" (the app has only the brush), the dash in "it's that simple", and "12 px" (the intensity is 1 to 100). The table is in `.local/landing-mockup/feedback.md`, read by PM against `claims-check.md`'s rules. Nothing leaves the scope.
**Why:** the mockup has the look he imagined in D-041; the preview and the zoom change the renderer and the editor's input, and v1 is already built and under review; section 4 shows what the page has nowhere else.
**Decided by:** Ícaro, directly in BLU-21. PM's readings, open to his veto: the stepper is a layout, so the heading approved in D-042 change 6 ("Blur part of an image in three steps") stays unless he says otherwise; BMI-129's place among the post-v1 items (only "after v1", next to BMI-127; the order among them is not decided); the list of controls in point (5), taken from the README and the backlog.
**Affects:** D-041 point (3) (the mockup has arrived), D-031 (confirmed), BMI-085 (criteria for sections 1 to 4, the editor's layout, the reserved place of the toggle, every control kept; the mockup is no longer a dependency), BMI-084 (the cards, the stepper and section 4, written by the Copywriter in BLU-66), BMI-127 (the reserved place and his description), BMI-129 (new), `specs/preview-modes.md`, `specs/mcp-for-agents.md` (the landing non-goal now allows the MCP card, BLU-73), `status.md` "Now", "Next" and "Blocked".

### D-042 — The three use-case pages stay, each with the editor, and the ten changes of the landing critique are approved (2026-11-23)

**Decision**, Ícaro's own answers to a question card in BLU-21, resolved by him (human only) at 22:10:49Z on 2026-11-23. PM read the card and its result, not a relay: the options he picked are `keep` and `all`.
(1) **Q-024 is closed: the three use-case pages stay.** His answer: "Ficam: 3 páginas pequenas, cada uma com o editor, linkadas a partir da principal". So BMI-085 builds four pages: the home (the app's screen with the copy underneath, D-032) and three small pages, `/blur-license-plate/`, `/blur-text-in-screenshot/` and `/blur-face-in-photo/`, **each with the editor on it**, all three linked from the home. On those pages the editor's drop zone is the call to action, so they carry no "Open the editor" button. The SEO notes' route (a Vite multi-page build with static copy outside the element the app mounts into, no new dependency) still applies, now with the app mounted on every page.
(2) **The landing critique: "Sim, as 10".** The ten changes of section D of `.local/landing-improvements.md` are approved for BMI-084's copy: (1) "What people hide with it" on the home (C1-1); (2) the leaked SEO sentence deleted from the screenshot page (C3-1); (3) the Pixelate row caveat (C1-4); (4) three FAQ items, safety first (C1-3); (5) the title tag and `og:title` with "Free" (C1-5); (6) "How it works" renamed "Blur part of an image in three steps" (C1-7); (7) the closing line "drop an image anywhere on this page or press Ctrl+V" in place of the duplicate GitHub line (C1-6), after the scroll check; (8) the meta and JSON-LD description with "or just the parts you paint" (C1-8), after a script recount; (9) a static H1 and subhead above the app (C1-2); (10) "original resolution" in the plate hero, "number plate" once, and the Windows/Mac answer (C2-1, C2-2, C3-2). Change 9 is copy in BMI-084; placing it above the app and the layout check are BMI-085's (ui lane), as are the scroll check of change 7.
(3) **What he did not decide stays as it is, neither applied nor discarded:** C1-9, C1-10, C1-11, C2-3, C4-1, C4-2 and the "Constraints worth revisiting" of the same file. They are not applied to the copy and not cut; if they come up again, they go to him.
**Why:** each search intent (plate, screenshot, face) gets its own answer and its own tool; the ten changes were the critique's best impact for the least effort.
**Decided by:** Ícaro, directly. The split of change 9 between BMI-084 (the words) and BMI-085 (the placement) is PM's reading, open to his veto. Nothing cut.
**Affects:** Q-024 (closed), D-041 point (5) (BMI-084's last blockers are gone), BMI-084 (`Blocked` → `In progress`), BMI-085 (four pages, the editor on each, the static H1, the scroll check), `status.md` "Now", "Next" and "Blocked".

### D-041 — The landing: marketing runs in parallel, the visual direction, and a light/dark toggle in the app (2026-11-23)

**Decision**, Ícaro's own words in the BLU-21 chat on 2026-11-23 (PM read both messages there, not relayed): at 22:05, "ao mesmo tempo quero ir avançando com a tarefa de copy a UI UX da página!!! Já imagino a logo grande, visual limpo e claro, crie também um prompt pra mim gerar uma UI em outro agente especializado em landing pages preto e branco, detalhes azul, minimal, fácil, clean, rápido, funcional, SUPER MEGA HIPER RAPIDO"; at 22:07, "adicione tambem essa feature https://ui.shadcn.com/docs/dark-mode".
(1) **The marketing lane runs in parallel with the code queue.** The landing copy (BMI-084) no longer stands by: this replaces D-039 point (1) "Marketing ... stand by" for the marketing lane only. The code queue keeps one writing agent at a time, in D-039's order, and Dev Server still stands by. The marketing lane writes only its own files (`docs/marketing/`), so it doesn't collide with a code branch; its commits still go through the Git agent, and nothing is published.
(2) **Visual direction of the landing:** a big logo at the top, a clean and clear look, black and white with blue only in details (the two-tone blue of D-038, `#0d62b8` on light and `#7cc4ff` on dark, never in the logo), minimal, easy, functional and very fast. It feeds BMI-085 (the build) and BMI-078 (the brand on the site).
(3) **A mockup from an external agent is the visual reference of BMI-085.** The Orquestrador wrote the prompt (the `prompt-ui-landing` document in BLU-21); Ícaro generates the UI in a landing-page agent of his choice and brings it back. Until it arrives, BMI-085 has no visual reference and stays `Idea`; nothing is built from the prompt itself.
(4) **The app gets a light/dark theme toggle** following the shadcn/ui dark-mode pattern: Light / Dark / System, default System, the choice remembered in the browser, applied before the first paint, no transition on the switch. The app is Vue and Vite, so the pattern is used and not the React packages (`next-themes`, `lucide-react`). New item BMI-144, `Should`, v1 (Ícaro asked to add it next to the landing, which is v1). This closes what D-027 point (4) and D-020 left open ("The app's color theme is still to be decided with him later"): both themes, with a toggle. Which colors each theme uses comes with the landing build (BMI-085, from the mockup and the kit palette); BMI-144 is the mechanism and the toggle.
(5) **BMI-084's blocker is corrected.** D-039 point (5) listed "the three `audience.md` edits"; PM checked `main` (`05645f8`): the CSP caveat is in P1 (`docs/marketing/audience.md` line 54) and the automatic-detection objection in P2 and P3 (lines 63 and 72), as authorized by D-033. The third is a check before the copy leaves draft (the "no analytics cookies" pillar against BMI-082), not an edit, so it stays a criterion and isn't a blocker. What is left from Ícaro is only **Q-024** and **the landing critique** (`.local/landing-improvements.md`, section D, the ten changes); the Orquestrador asked him both in BLU-21 on 2026-11-23. When he answers, BMI-084 returns to `Ready` for the marketing lane.
**Why:** he wants the page's copy and look to move now, while the code queue does the privacy and CI work; the toggle is his request for the page he imagines.
**Decided by:** Ícaro, directly in BLU-21. Points (4)'s placement (`Should`, E8, position 8 of the code queue) and (5)'s reading of `main` are PM's, open to his veto. Nothing cut: every item keeps its milestone and priority.
**Affects:** D-039 points (1) and (5), D-027 point (4), D-020, BMI-084 (blocker reduced to Q-024 and the critique), BMI-085 (visual reference, both themes), BMI-078, BMI-144 (new), `status.md` "Now", "Next" and "Blocked".
**Followed by D-042 (2026-11-23, Ícaro):** Q-024 and the landing critique are answered. BMI-084 went straight to `In progress` instead of `Ready`, since the Copywriter had already started on his answers (BLU-57).
**Followed by D-043 (2026-11-23, Ícaro):** the mockup arrived and is BMI-085's visual reference (point 3).

### D-040 — The Firefox and WebKit job runs on every pull request that touches more than docs (2026-11-23)

**Decision:** widens PM's own path filter from BMI-089, confirmed in D-039 point (7) (no veto had arrived). On a pull request, the `e2e-firefox-webkit` job runs **unless every changed file is documentation**: under `docs/`, `marketing/`, `brand/` or `.claude/`, any `*.md` file, or `LICENSE`. Every other change runs it, including `src/` (all of it: `engine/`, `input/`, `export/`, `ui/`, `i18n/`), `e2e/`, `index.html`, `public/`, `vite.config.ts`, `security-headers.ts`, `package.json`, `pnpm-lock.yaml`, `playwright.config.ts` and `.github/workflows/`. A push to `main` keeps running it always. The YAML comment says exactly this rule and nothing broader.
**Why:** the opus reviewer of PR B (finding 2) showed that the first list (`ci.yml`, `playwright.config.ts`, `e2e/`, `src/engine/`) left out the very places where Firefox already behaved differently: the paste (`src/input/`), the WebP download (`src/export/`), and a Playwright bump in `package.json`/`pnpm-lock.yaml`, which swaps the Firefox and WebKit binaries. The reviewer proposed adding those four paths; PM goes one step further and lists what may skip the job instead of what must run it, because an allow-list goes stale as code moves (BMI-092's second bug was in `src/ui/editor.ts`, also outside both lists) and a stale list fails the same way PR #2 did: green on the PR, red on `main`. The cost is only CI time (the job has a 25-minute ceiling; the repository is public, so the minutes aren't billed). It adds a check and removes none, the same idea as D-036's Docker path filter.
**Decided by:** PM, as the owner of the filter it widens. Reversible; Ícaro can overrule.
**Affects:** D-039 point (7) (the list there is replaced by this rule), BMI-089 (PR B: the `changes` job in `.github/workflows/ci.yml` and the coverage note in `docs/quality.md`, both applied by the Dev Quality worker in the same rework round as the reviewer's other findings), `status.md` "Now".

### D-039 — Order and eligibility of the delegation plan, by PM (2026-11-23)

**Partly replaced by D-041 (2026-11-23, Ícaro):** the marketing lane no longer stands by (point 1), and BMI-084 waits only on Q-024 and the landing critique (point 5). The code queue keeps one writer at a time.

**Point (1) relaxed for the ui lane by D-046 (2026-11-24, Ícaro's direction at 05:30Z in BLU-21):** two code writers at once in the ui lane, on separate worktrees with no shared file. The quality lane keeps one writer.

**Decision**, by PM, on the plan the Orquestrador drew up in BLU-3. Ícaro passed this decision to PM in BLU-3 on 2026-11-23 and wrote "destrave e prossiga!" in BLU-4 the same day. Each point is open to his veto.
(1) **Order**, one writing agent at a time, each on its own branch and PR: BMI-092 PR A → BMI-089 PR B → BMI-135 → BMI-094 → BMI-090 (config part) → BMI-076 (dependency-review) → BMI-093. BMI-066 takes the next free slot from 2026-11-28, ahead of any `Should` still queued, and its gate includes a clean `pnpm install --frozen-lockfile`. BMI-082 is out of the queue. Marketing and Dev Server stand by. Being later in the queue is ordering, not a cut.
(2) **BMI-135 after PR B**, which keeps the PR A → PR B order of D-036 and stops two PRs from editing `playwright.config.ts` and `docs/quality.md` at the same time. It comes before BMI-094, although it is a `Should`, because it removes false failures from every later gate.
(3) **BMI-090's dependency on BMI-071 counts as met to start**: its files are on `main`. BMI-071 becomes `Done` together with BMI-090.
(4) **BMI-090 and BMI-076 start on the part that doesn't need Ícaro** (the 0.1.0 config and the release sentence; the dependency-review). Both items stay open until every criterion is met. If the scorecard allowlist doesn't exist when the PR leaves draft, the scorecard goes in a second PR with the same criteria.
(5) **BMI-084 → `Blocked`** on Ícaro (Q-024, the three `audience.md` edits, the landing critique), not `Ready`.
(6) **BMI-082 → `Blocked`** on Ícaro's yes to the Vercel preview experiment, which is outward-facing.
(7) **The Firefox/WebKit job also runs on PRs** that touch `ci.yml`, `playwright.config.ts`, `e2e/**` or `src/engine/**` (BMI-089): confirmed. It adds a check and removes none.
(8) **Dependabot's PR #3 stays open and unmerged** until BMI-093 closes it (D-036).
(9) BMI-094 becomes `Ready` once PR A is committed; it was merged as `715e381`, so it is `Ready`. BMI-093 becomes `Ready` once BMI-089 PR B is committed.
**Why:** privacy first (D-036), then the CI that proves Firefox, then what removes false failures, then the rest by dependency. Items whose next step is Ícaro's can't be picked up by a lane, so they aren't `Ready`.
**Decided by:** PM, at Ícaro's direction in BLU-3 and BLU-4. Scope unchanged: every item stays in v1 with the same priority.
**Affects:** BMI-066, 076, 082, 084, 089, 090, 093, 094, 135; `status.md` "Now" and "Next".

### D-038 — The logo is black or white only; the blue is an accent outside the logo (2026-11-23)

**Decision**, Ícaro's own words in the BLU-9 task (2026-11-23, not relayed): "O tom de azul ficou legal, mas não gostei da aplicação na logo. Remova, deixe apenas 100% branca ou preta na logo, e o tom de azul você pode deixar para a landing page, detalhes e no brand kit." (1) The logo (horizontal and stacked lockups, and the mark on its own) exists only in **black** and in **white**. The two blue colorways are removed. (2) The two-tone blue (`#0d62b8` on light backgrounds, `#7cc4ff` on dark ones) stays the only accent color. It is used on the landing page, in interface details and in the brand kit's materials, and **never in the logo**. (3) The icons and favicon (16, 32, 48, 180, 192 and 512 px) are applications of the logo, so they lose the blue too: dark background, all-white mark. Ícaro answered the BLU-9 question card directly on 2026-11-23: "Sim, ícones sem azul".
**Why:** he liked the blue but not on the logo.
**Decided by:** Ícaro, directly in BLU-9.
**Affects:** D-027 (points 1 and 3 replaced as above: four colorways become two, and the icons lose the blue bar; the two-tone blue as the only accent still stands), BMI-075 (criteria changed, back to `In progress` while the designer redoes PR #6), BMI-078 (the favicon it puts in `public/` is the new one), `brand/README.md` in PR #6.

### D-037 — Strategic direction: an MCP for each tool of the family (2026-11-22)

**Decision** (a direction, scope not closed), as relayed by `-aa` from Ícaro's own words: "we have to have mcp.blurmyimage.com" and, for each micro-SaaS, the same ("mcp.cut...", "mcp.pixelate", "mcp.backgroundremove" and so on): "this is where the value lives": each tool is established on the web with SEO and GEO/AEO as the free, global MCP that works best for agents. He also plans to launch several separate tools (a map is in `.local/tool-sites/`, git-ignored). PM opens a new epic, E10 (MCP and discovery by agents), with `Idea` items only and a spec outline first (`specs/mcp-for-agents.md`); nothing is implemented, no domain is bought, and no pull request is touched. The spec covers the family, not only blur. The label D-036 that `-aa` used is taken by the answers after the merge, so this is D-037.
**Why:** his strategy for where the product's value lies.
**Decided by:** Ícaro, per the orchestrator session. Scope closed later.
**Affects:** epic E10, BMI-139 to BMI-143, Q-027, Q-028, the landing and README (nothing may mix the promise of the web app with the MCP's).

### D-036 — Answers after the merge: the BMI-087 text, the Playwright port, Node 26, and the priority of the privacy bug (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answers: (1) the `pt-BR` text of the cut-download error (BMI-087, PR #4) is **approved as it is**: "O download foi interrupido. Se a imagem for grande, baixe o arquivo e abra-o aqui." (2) **BMI-135** (the shared port 4173 of the e2e, `reuseExistingServer`) **moves from `Later` to `Ready`**, `Should`, quality lane: it has already caused a false failure twice and now contaminates the Firefox diagnosis; outside the CI Playwright must not reuse another process's server (or must use a free port). (3) **Node 26**, closing Q-026: he chose **(a), move everything to 26**: Docker with a pinned pnpm 12.18.0 in place of corepack, the CI (`setup-node`, four places), `engines` and the README; PR #3 is closed afterwards; in a PR of its own, **after BMI-089 and BMI-092**; extra criterion: the Docker job also runs on PRs that change the `Dockerfile` (a path filter), so that the change is proven before the merge, since PR #3's green proved nothing because that job runs only on `main`. (4) **BMI-092 has the highest priority**: plan approved, PR A first (`src/engine/renderer.ts` with `preference: ["webgl"]` and a regression test that fails without the fix), PR B (e2e and CI) after; `-aa` checked line 48 of `renderer.ts` on `main`; the worker (Firefox 159) reproduced it. `-aa` takes the manual Firefox check (a WebP download gives a file) and a test without WebGL (`webgl.disabled`) to him. None of this cuts support.
**Why:** the privacy bug is the one thing that makes the product do the opposite of what it says; the port problem wastes diagnosis time; Node 26 is the longer-lived LTS and the one the host already runs.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-087, BMI-135, BMI-093 (new), BMI-092, BMI-089.

### D-035 — After the merge: Actions may create PRs, the first release is 0.1.0, Dependabot's Node 26 bump waits (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answers: (1) GitHub Actions is allowed to create pull requests (the repository setting "Allow GitHub Actions to create and approve pull requests"; he turns it on in the GitHub settings or says "pode" in `-5b`'s session; `-5b` doesn't accept a relayed go). The `release-please` run on the merge commit failed with "GitHub Actions is not permitted to create or approve pull requests": it created the branch `release-please--branches--main--components--blur-my-image` but no PR, and it computed "updating from 0.0.0 to 1.0.0". (2) The first release is **0.1.0**, not 1.0.0: BMI-090 configures release-please for it; the existing branch is updated or redone without publishing anything; **no GitHub Release and no public tag exist before Ícaro merges the release PR.** (3) Dependabot PR #3 (the Docker base image from `node:24-slim` to `node:26-slim`) is evaluated read-only (BMI-091) and **not merged without his yes**, since it swaps the runtime. Information only: the squash author on `main` shows as "Neous", the public profile name, with the no-reply address.
**Why:** the release flow needs the permission to open its PR; a first public version of 1.0.0 would promise more than a pre-release is.
**Executed (2026-11-23):** Ícaro turned point (1)'s setting on; release-please then opened PR #15, `chore(main): release 0.1.0`, with nothing published (BMI-090). The side effect on the workflow token is recorded in D-030. **Point (2) held to the end (2026-11-24, PM read it with `gh`):** no tag and no GitHub Release existed until Ícaro merged PR #15 at 00:07:33Z (squash `e3b3811`); release-please then published the tag and the Release `v0.1.0` at 00:07:46Z. Before the merge Ícaro started the PR's checks by rerunning its workflow runs, in place of D-025's close and reopen; all green.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-071 (release workflow), BMI-090, BMI-091, README ("Requires Node.js 24").

### D-034 — The in-app warning: final texts, and it shows for every effect (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answers, closing Q-025: (1) Ícaro **read the `pt-BR`** of the warning and chose both optional changes. Final `pt-BR`, to be used exactly: "Desfoque e pixelização não escondem texto de forma confiável. Para algo secreto, cubra com uma tarja preta em outro editor ou deixe de fora." The `en` stays as the reviewer approved it: "Blur and pixelate don't reliably hide text. For anything secret, cover it with a solid box in another editor, or leave it out." (he didn't choose the optional "of the image"). (2) The warning is shown **for every effect** (blur and pixelate), keeping "Blur and pixelate" in the text: the ui lane adjusts the component, the e2e and the accessibility (aria, without repeated noise) and changes nothing else in the interface. Because it changes behavior, it goes back to the opus reviewer.
**Also accepted by Ícaro (relayed by `-aa`, 2026-11-22):** the new README line 47, "Obscuring faces and plates; not for text that must stay secret", the README line 58, "The app shows this warning with every effect.", and the `aria-describedby` on the group of effect radios.
**Why:** the reason for the warning applies to all three effects, and narrowing the text to Pixelate would suggest that blur is safe.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-088 (reopened for the behavior change), BMI-086 (the README sentence on where the warning shows), `src/engine/effect-catalog.ts` (`hasWarning`), `en.json` and `pt-BR.json`.

### D-033 — Merge after the fixes, the false statements corrected, the in-app warning rewritten, BMI-104 stays in Later (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answers (closing Q-023): (1) **Merge**: correct, push everything, and only then merge (option A). (2) **BMI-086 is authorized in full**: replace the "roughly 20 px" figure with sentences faithful to the 2016 PoPETs study in `README.md` line 58, `docs/research.md`, `docs/marketing/channels.md`, the pre-launch plan and the post (dropping its blocking note); take "brute force" and "use heavy Pixelate as a minimum" out of the README; fix line 78 (an `http://` link always goes through the proxy; the CSP is `connect-src 'self' https:`); and the three `audience.md` edits (the objection "does it find the faces or the plate for me?" in P2 and P3, **without making it the opening of the landing**; the CSP caveat in P1; a re-check of the "no analytics cookies" pillar against BMI-082 before the copy leaves draft); all of it read by the opus reviewer (faithful to the study, no-ai-slop). (3) **The in-app warning** (line 47 of `en.json` and `pt-BR.json`) is rewritten, with no new feature: blur and pixelate don't really hide what must stay secret, and for a secret one covers or crops. It is an item (BMI-088); Ícaro **reads the `pt-BR` before the merge**. (4) **BMI-104 (a solid box) stays in `Later`**, and the honest warning is its mitigation. (5) Q-022 (when the URL is public, the About field) and Q-024 (the use-case pages) are still with him, defaults in force.
**Precision recorded (2026-11-22, `-aa` and PM):** the number in the first reviewer's account was imprecise. In the paper the 45p blur radius belongs to sentences rendered as 24p Verdana, mosaiced with 8p tiles and then blurred, where the HMM-based recognizers keep a 70% accuracy score up to that radius (the brute-force ones up to 15p); there is no absolute threshold, and the conclusion in the abstract is that mosaicing and blurring "are not viable approaches for text redaction". PM extracted the paper's text to check this (notes in `.local/study-popets-2016-extract.md`, outside git). **No loose number goes into public text.** `-aa` repeated the older number to Ícaro in the question he answered; what he authorized was "correct it with sentences faithful to the study", so the version without numbers is within his authorization and needs no new question.
**Why:** a public statement that overstates what the study found is a defect, and the product's own warning should not promise what the study doesn't.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-086, BMI-088, BMI-104, BMI-084 (the `audience.md` edits), the merge of PR #2.

### D-032 — Landing choices (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answers, closing Q-021, exactly as he gave them: (1) the landing is **the app's screen with the copy underneath**, against PM's recommendation of a page of its own; the hero has the editor's drop zone, there is no separate home page with a button. (2) In the FAQ he ticked **only** "the FAQ states both link limits": 100 MiB for the browser's direct fetch, and about 4.2 MiB (`MAX_BYTES`, 4,400,000 bytes) through the proxy. He did **not** tick "the FAQ states Vercel's 1-hour request log" nor "the face section opens with 'no automatic detection'": both are treated as **not wanted** in the FAQ and at the start of the face section. That doesn't take the 1-hour log out of the README, which carries it by D-004 item 1 and keeps it; it only concerns the landing. If the landing needs the detection notice, PM asks him again. (3) Silence about phones and about analytics: yes.
**Why:** his choices. The README stays the full statement; the landing stays short.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-084 (criteria changed), BMI-085 (reshaped), Q-024.

### D-031 — Preview modes and the editable effect stack come after v1, in that order (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answer, closing Q-019: BMI-127 (preview: before and after, and no preview) and BMI-128 (the editable effect stack) come **after v1**, in this order: before and after first, the stack last. It is only an order; nothing he asked for was cut. The JavaScript cost of the preview is measured before any implementation (today's room is 1.31 kB). The meaning of "overlapping images" is a future question (Q-020) and blocks nothing.
**Why:** v1 is the README plus i18n, already built and under review; the two ideas change the renderer and the undo model.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-127, BMI-128, `specs/preview-modes.md`, `specs/effect-stack.md`.
**Confirmed by D-043 (2026-11-23, Ícaro, directly):** asked again with the mockup, he kept BMI-127 after v1; BMI-085's editor layout reserves the place of its toggle.

### D-030 — The rate-limit message in `pt-BR` is approved; `ossf/scorecard-action` is allowed (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answers: (1) the `pt-BR` text of the rate-limit message is approved as proposed, "Muitas solicitações vindas da sua rede agora. Tente de novo em cerca de um minuto." (`en`: "Too many requests from your network right now. Try again in about a minute."), so the pre-merge read of it is done. (2) Closes Q-012: `ossf/scorecard-action` is added to the Actions allowlist, pinned by SHA like the others; `-5b` applies the setting, and the scorecard workflow is written after the merge, in a PR of its own with the dependency-review workflow (BMI-076). **Correction (2026-11-22, per `-5b`): decided, not executed.** `-5b`'s environment blocked the write to the Actions allowlist (a security classifier, "Undermining Oversight") and `-5b` did not work around it. What is ready: `ossf/scorecard-action` v2.6.0 is an annotated tag pointing to commit `23f22cd43608bae7a1f1fa2603d7314dee9538a5` (verified by `-5b` as an ancestor of the official repository's main); the list today has 4 patterns ending in `@*` and `github_owned_allowed` true, and the update replaces the whole list, so it must carry those 4 plus the new one. Ícaro allows it directly in `-5b`'s session, or sets it himself in the repository's Actions settings. **State read on 2026-11-23 (PM, `gh api`, read-only):** point (2) is still not in effect, and there is no allowlist at all: `allowed_actions: "all"` (the selected-actions endpoint answers 409, "All actions and workflows are allowed on this repository"), `sha_pinning_required: true`, `default_workflow_permissions: "read"`, `can_approve_pull_request_reviews: false`, fork pull request approval `all_external_contributors`, log retention 90 days. Any action may run, pinned by SHA. Ícaro is reviewing these settings in BLU-21; nothing was changed by PM. BMI-076 records what it means for the scorecard workflow. **Settings read again on 2026-11-23, after Ícaro's changes (PM, `gh api`, read-only):** "Allow GitHub Actions to create and approve pull requests" is on (`can_approve_pull_request_reviews: true`), turned on by Ícaro on 2026-11-23 for release-please (D-035), which then opened PR #15. The default workflow permissions now read **`write`** (`default_workflow_permissions: "write"`), not the `read` recorded above. `allowed_actions` is still `"all"` with `sha_pinning_required: true`. The six workflows on `main` each declare their own top-level `permissions:` block, so no workflow gains access from the default today; a workflow added without that block would get write access. The Orquestrador recommended, and PM agrees, that Ícaro set "Workflow permissions" back to "Read repository contents and packages permissions" and keep the PR toggle on. It is his setting; PM records the value and decides nothing. BMI-076 is `Done` (`8fa6b5e`): the scorecard workflow runs under the current settings.
**Why:** the message and the allowlist were the last two answers waiting on him; the scorecard action is the OpenSSF project's own.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-081 (the `pt-BR` read is done), BMI-076 (the scorecard half no longer waits), the repo's Actions settings.

### D-029 — Hosted-only metrics, and sponsorship and donations first (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answers, closing Q-018: (1) Vercel Web Analytics and Speed Insights go on the **hosted deployment only**: nothing in the open-source code path, nothing in the Docker image, off by default in the code. His conditions: the README and the privacy text say what is true (the hosted site counts visits and speed, never images); the README's line 80, "No analytics cookies, no tracking pixels", stays only if Vercel's documentation confirms that Speed Insights uses no cookies, otherwise the sentence changes; the CSP and `e2e/privacy.spec.ts` change on purpose and keep proving that the open-source and Docker builds make no third-party request; one line in the app says it; PM checks whether a package or only a script is needed (the JavaScript budget has 1.31 kB of room). It is specified in `specs/hosted-analytics.md` and built after the merge of PR #2, in a PR of its own; nothing of it enters PR #2. (2) Monetization: **sponsorship and donations first**, GitHub Sponsors or Open Collective with no third-party script on the site; **no ads**.
**Why:** he wants numbers from the hosted site without touching the code people clone, and a way to fund the project that doesn't track anyone.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-082 (the metrics), BMI-083 (funding), README line 80, `docs/tooling.md`, BMI-003's "keep them off" line, `e2e/privacy.spec.ts`, `security-headers.ts`.

### D-028 — A privacy notice next to the link field; the rate limit and the WAF finding (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answers: the app gets a notice under the link field, with his wording. `en`: "Links are fetched through our server. Files you open, drop or paste never leave your browser." `pt-BR`: "Links são buscados pelo nosso servidor. Arquivos que você abre, solta ou cola nunca saem do seu navegador." The taglines don't change. It goes into PR #2 and changes no scope: the README already says links go through the proxy. Context: CodeRabbit checked and the app had no such notice, while the public answer on the `pt-BR.json` comment said it had; that answer was wrong, `-5b` corrects it, and PM's reply draft carried the same mistake (corrected). He also says he did everything of BMI-073 and turned off the Vercel comments (D-024 done).
**Why:** the claim "files never leave your browser" needs the exception for links said where the user pastes a link, not only in the README.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-079 (the notice), BMI-080 (docs on the rate limit), BMI-081 (the deny's message), BMI-073, the README privacy text.

### D-027 — Brand kit: his original lettering, the two-tone blue and the icons are accepted (2026-11-22)

**Partly replaced by D-038 (2026-11-23):** the logo is black or white only, with no blue colorways, and the icons have no blue bar. The blue stays the only accent, outside the logo.
**Point (4)'s open end closed by D-041 (2026-11-23):** the app's color theme is light and dark, with a Light / Dark / System toggle (BMI-144).

**Decision**, as relayed by `-aa` from Ícaro's direct answers, closing Q-016: (1) the wordmark is **his original lettering**, vectorized from `brand/source/logo-horizontal.png` (1983x793); Liberation Sans stays for running text only. The designer redoes the SVGs (horizontal and stacked, four colorways each) and touches the mark only if it has to change; vectorizing uses a mature tool (potrace or an equivalent) and the result is compared side by side with the original at small sizes. (2) The blue is two tones, `#0d62b8` on light backgrounds and `#7cc4ff` on dark ones, as the only accent: accepted. (3) The icons (favicon, apple-touch, 192, 512), as drawn now with a dark background and a light blue bar: accepted. (4) Applying the identity to the site (`index.html`, `public/`, the OG image) is a PR of its own after the merge of PR #2; the kit is a PR of its own too (`feat/brand-kit`), not part of #2. The app's color theme is still to be decided with him later.
**Why:** it is his logo and his brand, and D-022 lets the kit start from it.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-075 (criteria changed), BMI-078 (new), `brand/README.md` (the note about the Liberation wordmark becomes history; `OFL.txt` stays while Liberation is used for text).

### D-026 — CC-BY-3.0 accepted for development tools only, so the license check can use a maintained SPDX parser (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answer, closing Q-017: CC-BY-3.0 is accepted **for development tools only**, which lets `spdx-expression-parse` bring `spdx-exceptions` (a CC-BY-3.0 data package). Neither is shipped to the client or to the Docker image. The swap that was prepared goes in, and the dev-only rule is explicit in the check: a production dependency under CC-BY-3.0 still fails.
**Why:** the project prefers the maintained library over a hand-written evaluator, and the allowance changes nothing in what ships.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-077 (the license check), `scripts/check-licenses.mjs`, `package.json` and `pnpm-lock.yaml` (lock files).

### D-025 — Answers on the three CodeRabbit findings that needed Ícaro (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answers, closing Q-015: (1) **release-please**: the first release PR is closed and reopened by hand to start its checks; the workflow stays as it is and no new secret is created. (2) **Direct fetch**: it gets a timeout **and a size cap** (his choice, against PM's recommendation of a timeout only; his choice stands). PM sets the value, with a reason, in BMI-077, and the error uses the existing `too_large` i18n code in `en` and `pt-BR`. (3) **Tagline**: kept as he approved it (D-010); the PR answer says the README and the meta description carry the exception for links. (PM first wrote "and the app's own notice" here and in the reply draft without checking: the app had no such notice, CodeRabbit found it, and D-028 adds it.)
**Why:** each is his call: a credential, a limit that can refuse an image, and his own wording.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-077, PR #2 (answers only where we refuse or explain).

### D-024 — Turn off the Vercel pull-request comments (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answer, closing Q-014: the Vercel comments on pull requests are turned off. Ícaro flips the toggle in the Vercel dashboard (Project Settings, Git); `-5b` deletes the existing comment on PR #2, already ordered by `-aa`. Previews and the GitHub status check stay.
**Why:** the bot's public comment on PR #2 carried the project ID and the team slug, and it comments on every PR.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** PR #2, team.md's Vercel notes.

### D-023 — Path filters let CodeRabbit review PR #2 (2026-11-22)

**Decision**, taken by `-aa`, `-f5` and `-5b` as option A of the former Q-013 (PM's recommendation, tried first on `-aa`'s word; PM hasn't seen the file): the committed `.coderabbit.yaml` (`57e170d`) uses path filters that take `docs/`, `marketing/`, `.claude/`, markdown and `public/` out of the review, while code, security and CI files stay in, and `drafts: true`. CodeRabbit's status on PR #2 went from "skipped" (134 files over the free plan's limit of 100) to "Review in progress". Ícaro's condition, a merge only after CodeRabbit's corrections, is met by this route and stays in force; he can overrule the filters.
**Why:** the file count was the only thing that stopped the review, and the filtered files are text and assets, not code.
**Decided by:** `-aa` with `-f5` and `-5b`, under Ícaro's order (D-018), not by Ícaro himself. Reversible. Result: the review came out line by line, so the open-source plan covers PR #2 (per `-aa`; reading the CodeRabbit dashboard is still Ícaro's).
**Affects:** BMI-050 (the review step), PR #2. Closes Q-013.

### D-022 — The logos are Ícaro's and may be published under MIT (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answer ("licença minha", PM did not hear it directly), closing Q-011: the two logos are his and may be published under the repo's MIT license. He didn't name the tool they came from, so the record says only "created by Ícaro". The brand kit may start from the shape of his symbol and from his wordmark; redrawing the wordmark in a free font (SIL OFL) for a clean vector is the designer's call, not required by license.
**Why:** it settles whether the raster logos can be redrawn and published.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-075 (criteria loosened accordingly), `brand/README.md`. PM did not check the wordmark's typeface; if it comes from a commercial font, that font's own license is a separate matter from the logo's.

### D-021 — Old commit hashes stay reachable: risk accepted; the e-mail toggles are on (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answers (PM did not hear them directly): (1) the pre-rewrite commits may stay reachable by their full hash on GitHub until it garbage-collects them, and he **accepts the risk**: no request to GitHub Support and no new repository; (2) the two e-mail settings of his GitHub account, "Keep my email addresses private" and "Block command line pushes that expose my email", are **on** (he sent `-aa` a screenshot; PM hasn't seen it); (3) BMI-075 and the E8 epic are fine as described.
**Why:** the old hashes aren't linked from any ref (PM checked `refs/pull/1/head` and the branches), so reaching them takes the full hash; a repository replacement or a Support request wasn't worth that. The two toggles stop a future commit from exposing the old address.
**Decided by:** Ícaro, per the orchestrator session. Irreversible once the repo is public.
**Affects:** D-015 (its residual risk is now an accepted one), BMI-050, BMI-075.

### D-020 — Visual identity for the product (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct request (PM did not hear it directly): the product gets a visual identity, minimalist, black and white with blue as the accent, built from the two logos he added. It enters v1 by his order, as BMI-075 (`Should`, so the `Must` count doesn't change). It covers vector logos, a minimal palette, favicon, the OG image base, the marketing templates' CSS and a short guide. Applying the identity inside the app (theme, components) is a separate item for the ui lane, groomed later with him; `src/**` isn't touched here.
**Why:** he wants a consistent identity for the repo, the OG image and the posts before launch.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-075 (new), Q-011, `marketing/social/templates/brand.css`, the OG image, `.gitignore` (the raw sources).

### D-019 — Ignored Build Step on the Vercel project before the rewritten `main` is pushed (2026-11-22)

**Decision**, as relayed by the orchestrator session (`-aa`) from Ícaro's direct answer (PM did not hear it directly): before `-5b` pushes the rewritten `main`, `-f2` sets the project's Ignored Build Step to `test ! -f package.json`. A tree with no `package.json` (today's `main`) is skipped and the live site stays; a tree with the app builds as usual, also after the merge. `-5b` pushes `main` only after `-f2` reads the value back. `-f2`'s environment denied the change (a PATCH of `commandForIgnoringBuildStep`, "Destructive or Unwanted Actions"), and a relayed authorization doesn't change that, so **the execution is Ícaro's** (he saved it in the dashboard, 2026-11-22, per `-aa`; the read-back by `-f2` is still to come): Project Settings, Git, Ignored Build Step, Custom, command `test ! -f package.json`, Save. Read back by `-f2` right after the denial: the value is `None`, so production is **not protected yet**, and `-5b` must not push `main` until `-f2` reads the new value back. This replaces any earlier acceptance of the site going down, which was given without the exposure below.
**Why:** pushing `main` would otherwise trigger a static deployment of the repository root (no app, no build), taking the site down and serving files such as `/CLAUDE.md` and `/docs/*.md` by URL.
**Decided by:** Ícaro, per the orchestrator session. Reversible.
**Affects:** BMI-050 (a step before pushing the rewritten `main`), BMI-003 and BMI-073 (a Vercel project setting), D-015.

### D-018 — Final order: rewrite, flip, protections, CodeRabbit config, review, merge (2026-11-22)

**Decision**, as relayed by the orchestrator session (`-aa`), the fallback Ícaro had accepted in advance: `-f5` confirmed that on the CodeRabbit Free plan with a private repo CodeRabbit only writes a summary and does no line-by-line review; the open-source plan, for a public repo, does review. So the order of D-017 changes to: (1) rewrite the commits (D-015); (2) flip the repo to public, only with `-aa`'s explicit go, after `-5b`'s report on the rewrite; (3) the BMI-050 protections; (4) `.coderabbit.yaml` committed; (5) PR #1 out of draft and `@coderabbitai review`; (6) the corrections; (7) merge. Supersedes D-017's order; D-015, D-016 and the rest of D-013 stand.
**Why:** a code review before the merge needs a public repo; Ícaro chose the order with this fallback foreseen.
**Decided by:** Ícaro, per the orchestrator session (PM did not hear it directly).
**Affects:** BMI-050 (reordered again), BMI-073, README on `main`: the public `main` shows the old README ("planning, nothing implemented") from the flip until PR #1 merges, which PM flagged before and Ícaro's order accepts. No review comments exist yet, so the history rewrite loses nothing.

### D-017 — New order for going public: rewrite, review privately, merge, then flip (2026-11-22)

**Decision**, as relayed by the orchestrator session (`-aa`) from Ícaro's direct answer (PM did not hear it directly), revising the order in D-013 (its premise, that CodeRabbit reviews private PRs, didn't hold; D-018 changes the order again): (1) rewrite the history to the GitHub no-reply address (D-015); (2) PR #1 comes out of draft; (3) CodeRabbit reviews it while the repo is still private (a `CodeRabbit` status already shows on the PR); (4) its corrections are made; (5) PR #1 is merged; (6) only then the repo flips to public, with `-aa`'s go, so the public `main` is born with the new README. The merge stays the first "official" production deploy. The repo description and topics drafted in `docs/marketing/repo-metadata.md` are approved and `-5b` applies them.
**Why:** CodeRabbit turned out to review private PRs, so the flip no longer has to come before the review, and a flip after the merge doesn't show the old README on `main`.
**Decided by:** Ícaro, per the orchestrator session. Reversible until the flip.
**Affects:** BMI-050 (checklist reordered again), BMI-073 (the pre-merge items), D-013 (its order is superseded; the rest of it stands).

### D-016 — Vercel: publish the rate-limit rule, keep the site up, remove the uploaded-files deployment (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answers, closing Q-010: (a) the WAF rule on `/api/image` (30 requests per 60 s per IP, deny for 1 minute) is to be published and the site **stays up** (**decided, not executed**: see the correction below); its URL does not go into the README or any marketing text until he says; (b) the deployment that carries the files uploaded by `-f2`'s local deploy is removed, by `-f2`, and only that one (done and read back: it answers 404); (c) revoking the "Protection Bypass for Automation" secret is his own action in the Vercel dashboard; (d) confirmed that Hobby builds from a private repo. The other finding, the author address of the commits, was decided in D-015.
**Correction (2026-11-22, from `-aa`):** the rule was **not** published. `-f2`'s environment denied `vercel firewall publish` (the CLI's approval gate doesn't accept an authorization relayed by another session) and `-f2` did not work around it. The rule stays staged and `/api/image` has no rate limit. Ícaro decided to publish it; he publishes it himself in the Vercel dashboard (Firewall, Review changes, Publish) or allows the permission in `-f2`'s environment. Nothing here says "published" until `-f2` reads the active rule back. **Update (2026-11-22, from `-aa`):** done and read back. The rule "Rate limit image proxy" is published and active on `/api/image` (30 requests per 60 s per IP, deny for 1 minute, 0 pending changes), the bypass secret no longer appears in the project's API (Ícaro revoked it; `-f2` only checked that it is gone), and `ALLOWED_ORIGINS` lists the new domain from the next deploy. Caveat: `-f2`'s 13 test requests never reached the limit, so that the deny fires above 30 requests per 60 s is not proven.
**Why:** the proxy had no rate limit while reachable; the uploaded copy held internal handoff notes. Background: the project's first Git deployment was promoted to production by the Vercel Git integration (`-f2`, read-only evidence), not by a CLI deploy, so the alias has served a feature-branch build since 16:06.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-003, BMI-073, Q-005 (the URL stays out of the README until he says), D-013, `team.md` (nobody runs `vercel deploy` from the working tree).

### D-015 — Rewrite the history to the GitHub no-reply address before the flip (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro's direct answer, closing Q-009: the commits are rewritten to his GitHub no-reply address before the flip. `-5b` does it with a backup, a verification and `--force-with-lease`, and gives PM the old-to-new hash map so the docs can be corrected. The address isn't written in these docs.
**Why:** the author address would be public in every commit once the repo is public.
**Decided by:** Ícaro, per the orchestrator session. Irreversible for the old hashes.
**Executed and verified (2026-11-22, `-5b` and `-aa`):** every commit on the remote now carries only the no-reply address (87 commits; every tree identical to the backup; `main` has the same tree), pushed with the Ignored Build Step in place (the `main` push built nothing, the alias stayed, no `.md` file was served). The old-to-new hash map is in `.local/rewrite-map-old-new.txt` (outside git) and the hashes cited in `docs/product/` were corrected from it. PR #1 was **closed by GitHub during the push** (the branch and `main` had no common history for a few seconds) and the API can't reopen it, so a new PR replaces it. Residual risk, low: the pre-rewrite commits may stay reachable by their full hash on GitHub until it garbage-collects them. PM checked that `refs/pull/1/head` now points at the new head (`32c4e77`) and that no remote ref holds an old hash. Ícaro accepted this residual risk (D-021).
**Affects:** every commit hash cited in `docs/product/` and `docs/marketing/`, PR #1 (force-push, checks rerun), BMI-050. Two things to settle before pushing: `main` holds 5 of the commits and has no app in it, so pushing a rewritten `main` makes the Vercel Git integration build a production deployment from an app-less tree while the site is meant to stay up; and the repo's `user.email` must be the no-reply address first, or the next commit exposes the old one. `-5b` and `-f2` settle the first with Ícaro's go (one option is turning off deployment creation on the project while `main` is pushed, then back on).

### D-014 — The three `.claude/` skills may be published (2026-11-22)

**Decision**, as relayed by the orchestrator session (`-aa`) from Ícaro's direct answer ("posso publicar"): `brandkit`, `design-taste-frontend` and `no-ai-slop` stay in the repo and go public with it. Nothing is removed from the history. Closes Q-008.
**Why:** it was the one open item that blocked the flip. The exact origin of the three skills is still not documented: their `SKILL.md` files state no author, source or license, and the claim that they can be published is Ícaro's own. The PM recorded that, and did not verify it.
**Decided by:** Ícaro, per the orchestrator session. Irreversible in practice once the repo is public: the history stays public unless it is rewritten.
**Affects:** BMI-050 (the skills item, Q-008, is closed and the flip no longer waits on it; the flip still waits on Q-009, the author address), D-008. Note: this entry originally shared the label Q-008 with the author-address question; that one is now Q-009, and IDs are not reused.

### D-013 — Go public: yes, with CodeRabbit before the merge (2026-11-22)

**Decision**, as relayed by the orchestrator session (`-aa`) from Ícaro's direct answers to it (PM did not hear them directly): the go-public of BMI-050 is a **yes**. He wants CodeRabbit to review PR #1 before it's merged, and the free CodeRabbit only works on public repos, so the order of BMI-050 changes to: pre-flip checklist, flip, protections, CodeRabbit app installed (Ícaro's action), PR #1 out of draft (CodeRabbit ignores drafts), CodeRabbit's corrections, merge. The merge is authorized by him only after those corrections and with green checks. The flip itself happens only when `-aa` gives `-5b` the go, and Q-008 (origin and license of three skills) was open when this was recorded; D-014 closed it.
**Why:** a second reviewer on the largest PR before it lands on `main`. It reorders the checklist and cuts nothing.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-050 (checklist rewritten; the order is superseded by D-017), PR #1, D-005 (merging to `main` triggers the first production deploy once BMI-003 is done), BMI-003. Executed by `-5b` (git and GitHub), Ícaro (installing the CodeRabbit app), `-f5` (CodeRabbit session).

### D-012 — Create the Vercel project and deploy (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro ("Faça"): BMI-003 goes ahead, `Ready`. The project is created, linked to the GitHub repo through Vercel's Git integration and deployed, by `-f2` with the Vercel actions Ícaro authorized. If linking to GitHub needs the Vercel app authorized in the browser, `-f2` tells `-aa`.
**Why:** it unblocks the hosted URL (Q-005), the preview deployments on PRs and BMI-073.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-003, BMI-073, Q-005, D-005. A denied Vercel or GitHub action is recorded and reported; nobody works around it with another credential.

### D-011 — Apply the GitHub repository settings (2026-11-22)

**Decision**, as relayed by `-aa` from Ícaro ("Faça"): the GitHub settings of BMI-070 are applied: labels, squash-only merges, delete branch on merge, suggest updating PR branches. `-5b` executes them. Saved replies are a per-user GitHub setting, not a repository one, so they stay Ícaro's to add by hand.
**Why:** they keep the history linear and the PR flow tidy before the repo is public.
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-070.

### D-010 — Privacy wording and tagline say "image files" and match the URL proxy exception (2026-11-22)

**Decision**, as relayed by the orchestrator session (`-aa`) from Ícaro's direct answer to it ("ajustar tudo", PM did not hear it directly): the README and the `index.html` meta description say "Image files you open, drop or paste never leave your device." The `en` tagline changes to the same idea (for example "…Image files never leave your device."), and the `pt-BR` tagline is made consistent with the URL proxy exception. Translation files may be edited for this, through the ui lane. The final `pt-BR` wording is proposed by the PM and the worker and shown to Ícaro before the merge, since he corrected `pt-BR` strings before (`fbf8779`).
**Why:** "Images you open, drop or paste never leave your device" is ambiguous because opening a link goes through the proxy; the `en` tagline ("It never leaves your device") and the `pt-BR` one ("Ela nunca sai do seu navegador") state no exception at all.
**Decided by:** Ícaro, per the orchestrator session. Reversible. He then read and approved the committed `pt-BR` tagline (`ccef665`) as it is, "Desfoque a imagem inteira ou como quiser. Os arquivos de imagem nunca saem do seu navegador.", and said not to switch to "Seus arquivos…" (relayed by `-aa`, 2026-11-22).
**Affects:** BMI-051 (criteria reopened), BMI-003 (meta tags and OG image use the final wording), `src/i18n/messages/en.json` and `pt-BR.json` line 4, `README.md` line 3, `index.html` line 6. Settles the "en vs pt-BR tagline" question that had been open since `fbf8779`.

### D-009 — Bundle budgets set to 45 kB initial and 195 kB total (2026-11-22)

**Decision**, as relayed by the orchestrator session (`-aa`) from Ícaro's direct answer to it (PM did not hear it directly): Ícaro accepts the `size-limit` budgets of 45 kB initial JavaScript and 195 kB for all JavaScript except the WebP encoder (brotli), replacing 35 kB and 180 kB. Closes Q-007.
**Why:** Vue (~26 kB) and vue-i18n's runtime (~16 kB) alone exceed 35 kB, so the old figure, measured before i18n existed, can't be met. The limits sit just above the measured 43.21 and 192.22 kB, so any growth is a visible decision. No feature is dropped. The README states no size figure; the budget came from the D-004 package.
**Decided by:** Ícaro, per the orchestrator session. Reversible.
**Affects:** BMI-061 (criterion rewritten to the new numbers), `docs/quality.md`, D-006 (which aimed at 35 kB).

### D-008 — `CLAUDE.md` and `.claude/` stay in the repo (2026-11-22)

**Decision**, as relayed by the orchestrator session (`-aa`) from Ícaro's direct answer to it (PM did not hear it directly): `CLAUDE.md` and `.claude/` stay in the repository. The `.gitignore` edit that ignored both is reverted by the git owner. This settles D-004 item 3.
**Why:** it was the mandatory "decide before going public" item; Ícaro chose to keep them. A minute earlier he had told the CodeRabbit session `-f5` it could remove them, then made keeping them his final answer.
**Decided by:** Ícaro, per the orchestrator session. Reversible while the repo is private. Once it is public, anything already in the history stays there unless the history is rewritten.
**Affects:** BMI-050 (checklist item closed), `.gitignore`. Licensing and provenance of the skills under `.claude/` (brandkit, design-taste-frontend, no-ai-slop) was the reason the item existed; this decision doesn't answer that, so BMI-052's audit record still lists it.

### D-007 — Code of conduct contact is set (2026-11-22)

**Decision**, as relayed by the orchestrator session (`-aa`) from Ícaro's direct answer to it: the `CODE_OF_CONDUCT.md` contact is the email address Ícaro named, replacing `<CONDUCT_CONTACT>`. The edit was made at 15:01 on his request through the `-f5` session; the git owner commits it. Closes Q-003. The address is deliberately not written in these docs.
**Why:** the placeholder blocked BMI-050. `SECURITY.md` needs no address (GitHub private vulnerability reporting).
**Decided by:** Ícaro, per the orchestrator session.
**Affects:** BMI-050 (placeholder line removed from the checklist), BMI-072 (note updated), BMI-052 (the "no email in the repo" check now has this one intended exception, the conduct contact).

### D-006 — Precompile the i18n messages to meet the size budget (2026-11-22)

**Decision**, as reported by the frontend session (`implementar-v1-editor-pixi`) and passed on by the git-owner session (neither PM nor git owner heard it directly): vue-i18n messages are precompiled at build time instead of compiled in the browser, to bring the initial JavaScript under the 35 kB budget. The frontend session implements it.
**Why:** `pnpm size` fails at 43.21 kB brotli against 35 kB, and the message compiler that ships with the runtime build is the largest piece Ícaro can remove without dropping a feature.
**Decided by:** Ícaro, per the frontend session, which asked him.
**Affects:** BMI-061, BMI-040 (follow-up), BMI-002 (CI waits for `pnpm size` to pass).

### D-005 — Production deploys on every merge to `main` (2026-11-22)

**Decision:** production deploys automatically when a PR is squash-merged to `main`, through Vercel's Git integration. Release tags (release-please, BMI-071) only version and changelog; they don't gate deploys.
**Why:** one maintainer, squash-only merges and CI that must pass before merge make `main` always releasable. Gating on tags adds a manual step with no review benefit. The security report also wants deploys through the Git integration, so no deploy token sits in GitHub.
**Decided by:** PM, from the community report's recommendation, resolving the former Q-004. Reversible; Ícaro can overrule.
**Affects:** BMI-003, BMI-071.

### D-004 — Quality, security and community standards package (2026-11-22)

**Decision**, as relayed by the git-owner session from `.local/standards/decisions.md` (Ícaro's answers; PM has not heard them directly, confirmation requested):
1. The proxy stays `GET /api/image?url=…`. No switch to POST. The README privacy text becomes honest: our code logs nothing, but Vercel's runtime log keeps the request path including the image URL, client IP and user agent for 1 hour on Hobby.
2. Single-key shortcuts (`B`, `E`, `[`, `]`) work only while the image canvas has focus (WCAG 2.1.4). `Ctrl/Cmd` shortcuts stay global. The README says so.
3. `CLAUDE.md` and `.claude/`: no change now. Deciding is a mandatory item on the go-public checklist. *Settled by D-008: they stay.*
4. The rest of the three reports is approved: community files, quality bar, CI, security headers and CSP, supply-chain settings, proxy fixes, privacy tests. Response targets: 7 days for issues and conduct reports, 7 days to acknowledge security reports.
5. License stays MIT. v1 scope is the full README; nothing is cut without Ícaro's direct yes.

**Why:** hardening and standards before the repo goes public, without changing the product's three-step scope.
**Decided by:** Ícaro, per the git-owner session.
**Affects:** backlog epic E7 (BMI-060 to BMI-073), BMI-002 (expanded), BMI-050 (go-public checklist), README shortcuts and privacy text. Item 2 changes a behavior the README currently describes as global: the README is updated in BMI-069.

### D-003 — i18n sequencing after the editor was built first (2026-11-22)

**Decision:** the editor UI was committed (`43525ae`) before i18n existed, with English strings hard-coded. Ícaro agreed to build i18n now over the existing UI: BMI-040 to BMI-044 in one pass, then every later story ships its `pt-BR` strings from the start.
**Why:** the committed UI is small enough to translate in one change, and the parity test (BMI-040) stops it from regressing.
**Decided by:** Ícaro ("ok prossiga, estou de acordo").
**Affects:** BMI-040 to BMI-044. Not answered by this decision: whether other sessions must pause adding UI strings meanwhile.

### D-002 — vue-i18n for internationalization (2026-11-22)

**Decision:** use vue-i18n v11 in Composition API mode, `en` bundled as fallback, other locales lazy-loaded, typed keys from `en.json`.
**Why:** it's the official Intlify library for Vue 3 and actively maintained (11.4.23 published 2026-11-19). It covers plurals, number formatting and lazy loading, so nothing is written from scratch. No i18n library was in the project yet.
**Decided by:** PM, under the engineering principles in CLAUDE.md (mature library first). Reversible until BMI-040 is merged.
**Affects:** BMI-040 to BMI-044, [specs/i18n.md](specs/i18n.md).

### D-001 — i18n in v1 with English and Brazilian Portuguese (2026-11-22)

**Decision:** v1 ships in `en` and `pt-BR`. The i18n structure is built before any further UI work, and from then on every UI story includes the `pt-BR` strings.
**Why:** adding languages after the UI grows means a refactor across every component. Today there are a dozen strings.
**Decided by:** Ícaro.
**Affects:** README (Languages section), backlog epic E5, Definition of Done.

### D-000 — Earlier decisions, recorded for reference (2026-11-22)

Made before this log existed. Details live in the linked docs.

- **MIT license kept.** Decided by Ícaro.
- **Repo stays private until a pre-release audit** (BMI-050). Marketing doesn't say "open source" until it's public.
- **Hosting on Vercel Hobby, Docker image as the tested exit path.** [docs/hosting.md](../hosting.md).
- **PixiJS 8 + pixi-filters over Canvas 2D `ctx.filter`.** Canvas filters only do gaussian and don't work on iOS Safari. [README, Tech stack](../../README.md#tech-stack).
- **Operations, not pixels:** original image + ordered operation list, undo as a pointer. [README, How it works](../../README.md#how-it-works).
- **One session owns git.** Other sessions hand it file lists and commit messages.
