# Launch playbook: reusable steps for each tool

Written 2026-11-29 for BLU-317 (parent BLU-313). English. Applies to every row of [launch-backlog.md](launch-backlog.md). Built on [channels.md](../channels.md), [seo-and-auction.md](seo-and-auction.md) and [demand-research.md](demand-research.md). Drafts only: nothing is posted, nothing is bought, no registry is touched. Ícaro approves each step ([D-016](../../product/decisions.md)).

## Evidence limits

- Rules for **Hacker News, Reddit, dev.to and Privacy Guides** are quoted from [channels.md](../channels.md), which read them on 2026-11-22. Reddit rules came from mirrors; read each sidebar on reddit.com before posting.
- **AlternativeTo, Product Hunt, Mastodon hashtag norms for launches, awesome-list contribution rules, MCP registry rules, GitHub topic limits:** not researched in this run. Each is marked "read the rules first" below, with no rule invented. A second pass with direct access is open question 7 in the demand research.
- Timing advice (days of the week) is a judgement call, not measured, except the r/webdev Saturday rule, which comes from channels.md.
- Metric thresholds below are my proposals, not industry benchmarks.

## 1. Repo and README readiness

Do this before any channel. Order matters.

1. **Public repo exists.** Run `gh repo view <owner>/<repo> --json visibility` and record the result. If it is not public, the tool is not open source: write "source will be published" or say nothing. Do not link a private repo. Making a repo public is Ícaro's call.
2. **README, top to bottom:** one-line job; what it does not do; link to the live page; how to run it locally; licence; how the privacy claim is checked ("open DevTools, Network tab, load the page, run the tool, no request carries your file"); any model download with its size; contribution note.
3. **Claims verified.** Record the Network-tab check (date, browser, result) in the metrics sheet. A model download is stated, not hidden. "Offline" stays out of titles until a network check confirms it ([seo-and-auction.md 4.2](seo-and-auction.md)).
4. **Licence of every model and dependency checked** by Dev Quality. No model name on a page before that.
5. **Text check** against the no-ai-slop skill for the README, the page and every draft.
6. **Page basics** (from the SEO plan, days 0 to 14): prerendered HTML, `SoftwareApplication` markup with price 0 only if the free claim is true, one-sentence answer at the top, Search Console verified by DNS or HTML tag, analytics only if Ícaro decides it for that tool (D-049 covers Blur My Image only), stated exactly in the page text.
7. **GitHub topics** are set once the repo is public. That is a repo setting, so Ícaro approves it.

Gate: a tool is Launch-ready only when steps 1 to 6 hold and are recorded.

## 2. Directories and registries

| Venue | What to submit | Rules and cautions | Owner |
| --- | --- | --- | --- |
| AlternativeTo | The tool as an alternative to the incumbent it replaces | Read the rules first (not checked). Launch-community drafts | Marketing |
| Product Hunt | One tool at most per launch; not every tool | Read the rules first (not checked). Needs a maker account | Ícaro posts |
| Show HN | Only a tool that works in a browser with no sign-up | See section 3. Not every tool | Ícaro posts |
| Reddit | Subreddit that fits the persona | See section 3 | Ícaro posts |
| dev.to | A technical article, written by Ícaro | See section 3 | Ícaro writes |
| Mastodon / Bluesky / LinkedIn | Short post with alt text | Cadence in [channels.md](../channels.md); only after the repo is public if the post says open source | Marketing drafts, Ícaro approves |
| Awesome lists | One PR per list, only where the tool fits | Read each list's contribution rules and recent activity. The SEO file names [paulaime/awesome-privacy](https://awesome.ecosyste.ms/lists/paulaime%2Fawesome-privacy), [edent/awesome-privacy](https://github.com/edent/awesome-privacy) and [Lissy93/awesome-privacy](https://www.github.com/Lissy93/awesome-privacy); only the metadata tools (LB-002, LB-012) fit today | Marketing drafts |
| MCP registries | The official registry at `registry.modelcontextprotocol.io` | Metadata only; package must be on npm or PyPI first; registry is in preview ([quickstart](https://modelcontextprotocol.io/registry/quickstart)). Not before the MCP privacy text exists (BMI-140) | Dev Server, Ícaro approves |
| GitHub topics | Tool names | Repo setting | Ícaro approves |

## 3. Community rules per venue

Quoted from [channels.md](../channels.md). Re-check before each use; rules change.

- **Hacker News.** [Guidelines](https://news.ycombinator.com/newsguidelines.html): do not use HN primarily for promotion; do not solicit upvotes. [Show HN](https://news.ycombinator.com/showhn.html): something people can try, ideally without signups; no landing pages. **Rule here:** Show HN only for tools that stand alone (default: LB-001 and LB-002). The account must also take part in other threads.
- **Reddit.** Sitewide Rule 2: abide by community rules, participate authentically, no spam ([rules](https://redditinc.com/policies/reddit-rules)). r/webdev limits sharing to Showoff Saturday ([mirror](https://r-weld.vercel.app/r/webdev)). r/InternetIsBeautiful follows 90/10 ([mirror](https://lr.eu.psf.lt/r/internetisbeautiful)). r/SideProject: no written rule found. Post from an account with real history there, not a project account. Rule: at most one post per subreddit per tool, and never the same text in two places.
- **dev.to.** [Terms, section 11](https://dev.to/terms): not designed primarily for promotion. [AI guidelines](https://dev.to/guidelines-for-ai-assisted-articles-on-dev): AI-assisted articles must not promote your own project. Ícaro writes these by hand, about one technical decision, with the tool as context.
- **Privacy Guides.** Project Showcase category only, after the developer contacts the team to verify ([guidelines](https://discuss.privacyguides.net/t/guidelines-for-posting-about-my-privacy-focused-project/36766)). Only for privacy tools (LB-002, LB-012), after launch.
- **Mastodon.** Server rules differ: infosec.exchange limits automated posts and bans AI-operated accounts; mastodon.social requires disclosure of generative AI; hachyderm.io needs approval. Personal account, replies by hand. Details in channels.md decision 3.
- **Bluesky, LinkedIn.** No AI-draft rule found. LinkedIn tone: no AI-sounding posts.
- **All venues.** Never ask for upvotes. Never post without Ícaro's approval. Disclose that it is Ícaro's own project.

## 4. Timing and order of channels

- **One launch at a time.** Space tools so the same people do not see two launches in the same week. The 90/10 rules on Reddit and HN mean the account must give more than it promotes.
- **Order for one tool** (relative to day 0 = page live and repo public):
  1. Day 0: Bluesky and Mastodon post (short, alt text). LinkedIn post.
  2. Day 0 to 1: Show HN (only if the tool qualifies, see section 3). Weekday morning US time is the usual advice; that is general knowledge, not checked.
  3. Day 1: Reddit post in one fitting subreddit. For r/webdev this means the next Saturday.
  4. Day 2 to 7: reply to every comment by hand. Answer in the venue where it was asked.
  5. Day 3 to 14: AlternativeTo listing; Product Hunt only for tools Ícaro picks.
  6. Day 15 to 45: one awesome-list PR; dev.to article if a technical decision is worth explaining.
  7. Day 46 to 90: Search Console review (SEO plan).
- **Buffer:** three channels, 10 scheduled posts per channel ([channels.md](../channels.md)). Manual venues never go through Buffer.

## 5. Reply templates

Short, plain, signed by Ícaro. Edit per thread; never paste unchanged.

- **"How do I know it does not upload?"** "Open DevTools, go to the Network tab, load the page, run the tool. You should see no request that carries your file. The page does download <model, size> once; that is the only large request. The code is here: <repo>." (Use only after the check is recorded.)
- **"This already exists (<incumbent>)."** "Yes, and <incumbent> is good at <real strength>. This one differs in <one verified difference>. If it does not fit your case, tell me why."
- **"Is it really open source?"** "The repo is public: <repo>, licence <licence>." If not public yet: "Not yet. I will say so when it is."
- **"Why is it slow on my phone?"** "The first run downloads <size>. After that it runs on your device. What phone and browser do you use? I will test it."
- **"Feature request."** "Thanks. Opened an issue: <link>." Never promise a date.
- **Hostile or spam-flag comment.** Do not argue. Reply once with the facts, then stop.

## 6. Metrics sheet (fill in after each launch)

Copy one block per tool. Record at day 7 and day 30. Buffer insights keep 30 days on the Free plan, so record before they expire. Whether a new tool carries analytics is Ícaro's decision (D-049 covers Blur My Image only); the page text states exactly what is counted. Use platform numbers, GitHub and Search Console.

| Field | Day 7 | Day 30 | Source |
| --- | --- | --- | --- |
| Tool ID | | | backlog |
| Launch date and channels used | | | |
| Network-tab check (date, browser, result) | | | DevTools |
| GitHub stars | | | GitHub |
| GitHub clones or visitors | | | GitHub Insights |
| Replies from strangers (count) | | | Each platform |
| Link clicks per channel | | | Platform or Buffer |
| Search Console impressions and clicks | | | Search Console |
| Branded queries (family name) | | | Search Console |
| Directory listings live (link each) | | | |
| Backlinks seen (link each) | | | |
| Complaints or bug reports | | | Issues |
| Time spent (hours, rough) | | | |

## 7. Post-mortem rule

Hold a post-mortem for a tool when any of these holds at day 30:

1. Fewer than 5 replies from strangers across all channels (same threshold as channels.md, a judgement call).
2. A verified claim turned out false, or a user reported a privacy problem. This one is held at once, not at day 30.
3. Zero Search Console impressions after day 90 (the SEO file's stop rule: say so to Ícaro).

Write it in `docs/marketing/portfolio/post-mortems/<LB-ID>.md`: what was expected, what happened, evidence, one change to the playbook. The outcome is a recommendation to Ícaro. Nothing is cut automatically; the tool stays in the backlog until Ícaro says otherwise.

## 8. Cross-tool calendar: first 6 launches

Dates are relative because no build exists and no domain is bought. **W0 is the week the first tool is Launch-ready (repo public, claims verified).** Spacing is three weeks, my proposal, so each launch gets its own comment window and no account breaks the 90/10 rules. If a tool is not Launch-ready, the next one moves up; the slot is not skipped silently.

| Slot | Tool | Week | Channels (all need Ícaro's approval) |
| --- | --- | --- | --- |
| 1 | LB-001 Remove background | W0 | Bluesky, Mastodon, LinkedIn, Show HN, Reddit (r/InternetIsBeautiful, r/webdev on Saturday), AlternativeTo, Product Hunt |
| 2 | LB-002 Image metadata remover | W3 | Bluesky, Mastodon (infosec side), LinkedIn, Show HN, awesome-privacy PR, Privacy Guides after launch |
| 3 | LB-003 Compress to a target size | W6 | Bluesky, Mastodon, LinkedIn, r/InternetIsBeautiful or r/SideProject, AlternativeTo |
| 4 | LB-004 Background blur | W9 | Per decision 3: a Blur My Image page, so Blur My Image channels |
| 5 | LB-005 HEIC to JPG | W12 | Bluesky, Mastodon, LinkedIn, Reddit, AlternativeTo |
| 6 | LB-006 Static QR generator | W15 | Bluesky, Mastodon, LinkedIn, one Reddit post, dev.to article by Ícaro |

Show HN is used for slots 1 and 2 only (default). Product Hunt for slot 1 only (default). That keeps the promotion share low.

### Owners per lane

| Lane | Owner | Work |
| --- | --- | --- |
| Product | PM/PO | Backlog items, status, specs per tool |
| UI | Dev UI | Tool page, brand system |
| Server | Dev Server | MCP package and registry listing (later) |
| Quality | Dev Quality | Licence checks, Network-tab verification |
| Marketing | Estrategista de marketing | Drafts, launch-community packages, persona P4, metrics sheet |
| SEO | SEO specialist | Page SEO, Search Console review |
| Review | Revisor | Reads each draft against no-ai-slop |
| Git | Git | Commits only |
| Dispatch | Orquestrador | Board and calendar in `dispatch.md` |
| Publish, buy, approve | **Ícaro** | Every post, every purchase, repo visibility |

### What Ícaro must decide (recommendation, then default)

1. **Approve the 3-week spacing and the first 6 slots.** Recommendation: yes. Default: calendar stays a draft; no date is set.
2. **Which tools get Show HN and Product Hunt.** Recommendation: Show HN for slots 1 and 2, Product Hunt for slot 1. Default: same.
3. **Reddit, HN and dev.to accounts.** Launch posts need accounts with real history. Recommendation: start taking part now. Default: no post goes out from an account without history.
4. **Make each tool's repo public before its launch.** Recommendation: yes, at Launch-ready. Default: not public, so no "open source" wording anywhere.
5. **Domain.** Recommendation: one family domain. Default: no purchase; `vercel.app`.
6. **Who writes the dev.to and Mastodon-disclosure posts.** Recommendation: Ícaro, in his own words. Default: those two venues are skipped.
7. **Second research pass** on Reddit, HN, Trends and AlternativeTo with direct access. Recommendation: before any launch copy. Default: no copy relies on claims from those sources.
