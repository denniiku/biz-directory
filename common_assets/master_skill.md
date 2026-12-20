# *SC WEB MASTER SKILL & CONSTITUTIONAL ENGINEERING GUIDE (`master_skill.md` — v6.1)

> **HOW EVERY DOMAIN & SUBDOMAIN GEMINI LM MUST USE THIS FILE:**
> 1. **Read First, Code Second:** Pair this file with `master_prd.md` (Tier 1 Master Constitution). If your workspace or notebook also contains a local domain `prd.md` / `skill.md` (e.g., `sistar-medix`, `sispet`, `ca-korea`, `cosmoseed`), layer those local rules on top (Tier 2 Local Layer).
> 2. **Classify Target Tier Before Touching HTML/CSS:** Check Section 0 below to confirm whether your target page belongs to **Tier A (`sc_web` 12 Domains)**, **Tier B (3 Standalone Legal Corporate MPAs)**, **Tier C (Independent Commercial Brand Subdomains)**, or **Isolated `mgnt`**. Never mix CSS shells across tiers.
> 3. **Pre-Inspect Existing Files:** Before changing any structural layout, header, navigation, or translation script, inspect the target folder's actual HTML/CSS/JS files so you never overwrite working pipelines with ad-hoc hacks.

---

## 0. ARCHITECTURAL TIER DECISION TREE (ZERO CROSS-TIER CONTAMINATION)

| Target Site / Folder | Tier | Navigation & Visual Shell | Translation Engine | Favicon & Git Deployment |
| :--- | :--- | :--- | :--- | :--- |
| **12 `sc_web` Domains** (`sistarcompany.com` root, `/01_sc/`, `/connect/`, `qubit-algorithm.`, `intelligence-core.`, `scarlet-ai.`, `qubit-biz.`, `biz-galaxy.`, `biz-hub.`, `biz-directory.`, `challengers.`, `partnership.`, `ir-pitchdeck.`, `media.`) | **Tier A** | `common_assets/common_new.css` + `nav_new.js` (`#sc-left-nav` 236px/64px, pastel gradient `linear-gradient(to right, #f0acf7, #acf7f0, #f7f0ac)`). **Zero inline global UI CSS.** | `common_assets/sc_translator.js` + `sc_translations.js` (`window.SC_TRANSLATIONS`, `localStorage.sc_lang`: `en kr id vn cn jp`) | Shared `*sc` rounded-square `favicon.svg` / `.ico`. Deploy via `common_assets\sync_all.ps1`. |
| **3 Operating Corporations** (`sc-sistarcompany\sistar-korea\`, `sistar-bh-korea\`, `pt-sistar-indonesia\`) | **Tier B** | Standalone 5-page MPA (`assets/mpa-shell.css` & `mpa-shell.js`). **Viewport-pinned `position: fixed` 2-tier top header** (0px top white gap) + compact 4-column horizontal footer. Distinct theme per entity. | `assets/mpa_dict.js` (`window.SC_MPA_DICT`): `En \| Kr` for KR entities; **Bahasa Indonesia primary `Ind \| Eng`** for `PT. SISTAR Indonesia`. | `../favicon.svg?v=3.0` (`*sc` orange/navy). Committed inside `sc-sistarcompany` Git repo (excluded from L3 sidebar scan). |
| **Independent Brand Portals** (`sispet.`, `/dazzle/`, `/ca-korea/`, `sistar-medix.`, `chd-medics.`, `cosmoseed.`, `proposal.`) | **Tier C** | Dedicated repository (`C:\projects\<repo>`) with brand-specific 2-tier sticky/fixed header, Swiss/editorial B2B grid, WhatsApp/RFQ concierge & 4-column corporate footer. **Zero `#sc-left-nav`.** | Local client-side JSON/JS static dictionary (`EN \| ID` or 6-lang) with instant DOM swap (`0%` 404 duplicate HTML files). | Brand's own `./favicon.svg` (zero conflict with main domain). Push directly via `git -C C:\projects\<repo> push origin main`. |
| **`mgnt.sistarcompany.com`** (`C:\projects\sc_web\mgnt` / `mgnt_sistar`) | **Isolated** | Independent internal management shell. | Internal | **Strictly excluded** unless user explicitly states **"for `mgnt`"**. |

---

## 1. AI DISCOVERABILITY, GEO & LLM SEO ENGINE ("LET AI WORK FOR AI" — ALL TIERS)
- **Mandatory Schema.org JSON-LD & Canonical Tag:** Every HTML page across Tiers A, B, and C MUST include `<link rel="canonical" href="...">` and a valid `<script type="application/ld+json">` block inside `<head>` defining `Organization` / `MedicalOrganization` / `Brand` / `Product` / `TechArticle` / `WebPage` + `BreadcrumbList`, explicitly linking `parentOrganization` to `*SC (SISTAR Company)` (`https://sistarcompany.com/`).
- **Zero-Noise Semantic HTML5:** Use `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<figure>`, `<table>`, and `<footer>` with clean heading hierarchy (`<h1>` -> `<h2>` -> `<h3>`) and tabular specifications so ChatGPT, Gemini, Perplexity, and SearchGPT parse unit economics, regulatory licenses, and clinical/product specs with zero ambiguity.
- **Sitemap Maintenance:** When adding new pages to standalone portals or `sc-sistarcompany`, keep `sitemap.xml` and `robots.txt` updated.

---

## 2. ANTI-AI ENTERPRISE DESIGN, US BENCHMARKING & EDITORIAL QUALITY (ALL TIERS)
- **Institutional B2B & Investor Gravitas:** Every page targets B2B buyers (importers, hospital directors, retail chains) and institutional investors (VCs, SPV partners). Eliminate generic AI clichés (neon purple cyberpunk glow, emoji clutter in headings, vague marketing fluff, or monotonous bullet-only pages).
- **US Category-Leader Structural Benchmarking:** When building or upgrading commercial/corporate portals, model information architecture and trust modules on proven US public/unicorn leaders—such as **Flexport / Drip Capital** (AI trade control tower, FTA tariff tunneling, B/L-backed BNPL), **IDEXX / Neogen** (10–15 min POCT clinical sensitivity/specificity tables, analyzer-cartridge razor/blade lock-in, USDA/AOAC safety matrices, 16-item HPLC COA), **Covetrus / MWI** (connected clinic EMR SaaS + cold-chain GDP SLA matrices), and **Central Garden & Pet / Open Farm / Fromm** (transparent ingredient anatomy, closed-loop HACCP QC, protected retailer margin governance)—adapted 100% to `*SC`'s real assets.
- **Editorial Visual Rhythm:** Combine executive prose paragraphs (`<p>`), quantified KPI metric strips (`tabular-nums`), comparative benchmark tables (`.sc-table` / `.clinical-table`), verified milestone timelines (1996/2001 -> 2011 -> 2013 -> 2026), code-native inline SVG architecture diagrams (`class="notranslate"`), and high-resolution local photographs.
- **Local `./storage/` Media & Zero-Duplication Rule:**
  - All page photographs and product images MUST be stored locally inside the target folder's `./storage/` (or `./storage/photos/`) and referenced via relative paths (`./storage/...`). Never rely on fragile external image hotlinks.
  - Validate downloaded image headers (`JPEG` / `PNG` / `WEBP`, minimum landscape resolution) and deduplicate via SHA-256 hashes so identical stock photos are never recycled across sibling corporate portals.

---

## 3. TIER A (`sc_web` 12 DOMAINS) — `common_assets` & NAVIGATOR GOVERNANCE

### 3.1 Master `common_assets` Inventory (`C:\projects\sc_web\common_assets\`)
`common_assets` is the Single Source of Truth mirrored into all 12 Tier-A repositories via `robocopy /MIR`:
- **Core UI & Styles:** `common_new.css` (pastel gradient, 236px/64px sidebar metrics, responsive tables, `.sc-btn-live-jump` & `.sc-live-jump-banner`, `.sc-pt-link`), `nav_new.js` (generated exclusively by `build_nav_new.ps1`).
- **Static 6-Language Engine:** `sc_translator.js` (pure static viewer reading `localStorage.getItem("sc_lang")` and `window.SC_TRANSLATIONS`, plus runtime `.sc-route` breadcrumb linker and `PT. SISTAR Indonesia` auto-linker), `sc_translations.js` (pre-translated static JSON dictionary for `ko`, `id`, `vi`, `zh-CN`, `ja`), `update_translations.js` (incremental Gemini batch translator).
- **Brand Icons & Storage:** `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` (`*sc` rounded-square identity), `common_storage/`.
- **Automation & Constitution:** `build_nav_new.ps1`, `sync_all.ps1`, `master_prd.md`, `master_skill.md`.
- **CRITICAL BACKUP RULE:** NEVER place `_backup*` folders or temporary files inside `C:\projects\sc_web\common_assets\`, because `sync_all.ps1` uses `robocopy /MIR` and would mirror them into all 12 GitHub repositories. Always store backups in `C:\projects\_backups_...` or `$env:TEMP`.

### 3.2 Zero Inline Patch Rule & Standard HTML Shell for Tier A
- **NEVER Override Global UI in Individual HTMLs:** Never write per-page CSS/JS targeting `#sc-left-nav`, `.sc-l1-link`, `.sc-l2-link`, `.sc-l3-link`, `.sc-lang-bar`, conflicting body left-padding (`220px`/`260px`), `main { opacity: 0; }`, or dynamic `?v=" + Date.now()` head loaders.
- **Standard `<head>` Loader & L2/L3 Monograph Shell:** Clone the canonical `<head>` loader (loading `common_new.css` and `nav_new.js` with `defer`; `nav_new.js` automatically embeds `SC_TR_LOAD` for `sc_translator.js`) and `<main class="sc-monograph">` structure.
- **Top Route & Live Portal Jump Standard:**
  - Start `<main class="sc-monograph">` with `<div class="sc-top-bar">` housing `<p class="sc-route">domain - l2 - l3</p>` on the left (auto-converted to interactive links by `sc_translator.js`).
  - Whenever a Tier-A page represents a business vertical that also has a live Tier-C commercial subdomain (e.g., `SISTAR MedIX`, `SISPet`, `Dazzle`, `CA Korea`, `CosmoSeed`), place `.sc-btn-live-jump` inside `.sc-action-btns` at the top right AND `.sc-live-jump-banner` directly beneath the main `<header>`/`<h1>` (`target="_blank" rel="noopener noreferrer"`).
- **Folder Naming & Navigator Builder (`build_nav_new.ps1`):**
  - Every L2/L3 menu folder MUST contain `index.html` and `./storage/`, using two-digit prefixes (`01_...`, `02_...`).
  - Symbol conversion in `Format-MenuTitle`: leading `01_` hidden; `-` -> space; `--` -> `: `; `+` -> `/`; `~` -> `-`.
  - Preserve L1/L2 hover delays (`480ms/420ms` L1; `380ms/350ms` L2), 13-item color-coded geometric L1 icons (ending with `■ media` and `■ connect`), and the 4 corporate L2 external-tab entries (`sistar-korea`, `sistar-bh-korea`, `pt-sistar-indonesia`, `sistar-vietnam`) under `sc-sistarcompany`.

---

## 4. TIER B (3 STANDALONE CORPORATE MPAs) — TECHNICAL & DESIGN SPECIFICATION

When editing `sc-sistarcompany\sistar-korea\`, `sistar-bh-korea\`, or `pt-sistar-indonesia\`:
1. **5-Page Multi-Page Architecture (MPA) per Entity:**
   - `sistar-korea` (`En | Kr`): `index.html`, `about.html`, `ai-platform.html`, `trade-finance.html`, `investors.html`.
   - `sistar-bh-korea` (`En | Kr`): `index.html`, `about.html`, `diagnostics.html`, `facilities-qa.html`, `cdmo-investors.html`.
   - `pt-sistar-indonesia` (**Bahasa Indonesia primary** `Ind | Eng`): `index.html`, `profil.html`, `logistik-cdob.html`, `ekosistem.html`, `kemitraan.html`.
2. **Viewport-Pinned 2-Tier Fixed Header (`position: fixed`) & Zero Top Gap:**
   - Governed by `<corp>/assets/mpa-shell.css` and `mpa-shell.js`.
   - **Tier 1 Slim Bar (`34px`):** Left links `*sc- sistar company` (single short hyphen, body-matched `13.5px` font) to `https://sistarcompany.com/`; far right houses `En | Kr` (or `Ind | Eng`) toggle.
   - **Tier 2 Corporate Navigator:** Emphasized company name + badge + 5 dropdown menus with 4 section `#anchor` sub-items each.
   - `.mpa-sticky-wrap` MUST remain `position: fixed !important; top: 0; left: 0; right: 0; z-index: 9999 !important;` with `syncFixedHeaderHeight()` dynamically matching `#sc-mpa-header` height (`background: var(--t1-bg)`) so scrolling keeps both bars pinned on screen with **zero white gap** at the top and zero `transform`/`filter` on `html, body`.
3. **Distinct Visual Themes Across the 3 Corporations:**
   - `theme-sk` (`SISTAR Korea`): Deep Slate Charcoal (`#090F1D`) top/footer + Dark Glass Tech Bar (`#111C2E`) & Electric Cyan (`#06B6D4`) mega-dropdown cards.
   - `theme-sbh` (`SISTAR BH Korea`): Clinical Prussian Blue (`#07263D`) top/footer + Pure White Swiss Medical Grid Bar & coded (`DX-01`) clinical dropdowns.
   - `theme-sci` (`PT. SISTAR Indonesia`): Equatorial Forest Emerald (`#052920`) top/footer + Warm Ivory (`#FCFBF7`) bar & full-width horizontal emerald/gold ribbon submenus.
4. **Compact Horizontal 4-Column Footer & Complete `mpa_dict.js` Translation:**
   - Keep the 4-column horizontal footer compact (Col 1: Entity name & URL + `*sc- sistar company` / `sistarcompany.com`; Col 2: 5 MPA page links; Col 3: 4 `*SC` operating corporations; Col 4: `sc@sistarcompany.com`, `+82 (0)10 2840 0485`, `+62 (0)81 394411 002`, `Seoul / Yongin, Gyeonggi-do, Korea`, `Bandung / Jakarta, Indonesia`).
   - Whenever text is added/edited on any of the 5 pages, update `<corp>/assets/mpa_dict.js` (`window.SC_MPA_DICT`) so 100% of main body and dropdown strings translate cleanly without breaking nested `<a>` links.

---

## 5. TIER C (INDEPENDENT BRAND SUBDOMAINS) — TECHNICAL & DESIGN SPECIFICATION

When working in independent brand repositories (`C:\projects\sispet` [root, `/dazzle/`, `/ca-korea/`], `C:\projects\sistar-medix`, `chd-medics`, `cosmoseed`, `proposal`):
1. **Repository & Asset Isolation:** Never overwrite Tier-C brand styles with `sc_web/common_assets`. Maintain each portal's own `./favicon.svg` (e.g., sky-blue outline heart in rounded square for `sispet` / `ca-korea` / `dazzle`), `./storage/` product/clinical assets, and unified 2-tier brand shell.
2. **Mandatory Group Lineage & Cross-Linking in Header/Footer:**
   - Tier-1 utility bar & 4-column corporate footer must clearly display `*sc- sistar company` (`https://sistarcompany.com/`), `PT. SISTAR Indonesia` (linked to `https://sistarcompany.com/pt-sistar-indonesia/`), sibling brand links (`sistar-medix`, `sispet`, `DAZZLE`, `CA KOREA`, `SISTAR Fair`), and verified WhatsApp/Email desks.
3. **Zero-404 Instant Client-Side i18n (`EN | ID` or 6-Lang):**
   - Prefer client-side JSON/JS dictionary switching (`localStorage` synced across main portal and sub-portals like `/ca-korea/`) translating UI chrome, B2B pages, AND product data arrays (`ca_korea_data.js`, `products.js`) instantaneously—never leave dead `./id__*.html` links pointing to non-existent files.

---

## 6. POWERSHELL, TRANSLATION & GITHUB DEPLOYMENT WORKFLOW (ALL AGENTS)

1. **UTF-8 (No BOM) & Node.js Builder Pattern:**
   - Always write files using `[System.Text.UTF8Encoding]::new($false)`.
   - For multi-file HTML generation, DOM parsing, or JSON dictionary updates, write a clean temporary Node.js script (`_task.js`), execute `node _task.js`, and remove it inside a `finally` block—preventing PowerShell quote/backtick escaping corruption.
2. **Gemini API Translation Rules (`update_translations.js` & `mpa_dict.js`):**
   - Never use runtime Google Translate widgets (`translate.googleapis.com` iframes/cookies).
   - For Tier-A `sc_web` pages, incrementally translate newly added English strings via:
     `node "C:\projects\sc_web\common_assets\update_translations.js" <domain-folder> ko` (or `all` for 5 languages).
   - In automated scripts calling Gemini REST API, dynamically verify HTTP 200 model availability (`gemini-flash-latest`, `gemini-3-flash-preview`, etc.) before batching.
   - Preserve exact English brand/technical tokens (`*sc`, `SISTAR Company`, `SISTAR Korea Co., Ltd.`, `SISTAR BH Korea`, `PT. SISTAR Indonesia`, `Qubit Algorithm™`, `Intelligence-Core`, `Scarlet AI`, `Buy4Me`, `K-SURE`, `c.a.n.`, `SISTAR MedIX`, `sisPet`, `DAZZLE`, `CA KOREA`, `CosmoSeed`, `OPTIBIO™`, `SafeCell™`, `S-Quick`, `Petcentric Pro`, `CDOB`, `BPOM`, `Kementan`, `KVGMP`, `ISO 13485`).
3. **Mandatory End-to-End Sync & GitHub Push:**
   - **After Tier-A or `common_assets` Updates:** Run `build_nav_new.ps1` and `sync_all.ps1` (temporarily setting `$env:GEMINI_API_KEY = $null` around `sync_all.ps1` if incremental translation was already completed, then restoring in `finally`). This auto-pins the latest `master_prd.md` & `master_skill.md` to `.github/copilot-instructions.md`, `GEMINI.md`, `AGENTS.md`, `CLAUDE.md`, mirrors `common_assets` across all 12 public domains, and commits/pushes to GitHub.
   - **After Tier-B Updates:** Commit & push `C:\projects\sc_web\sc-sistarcompany` (`git -C ... push -u origin main`).
   - **After Tier-C Updates:** Commit & push the target brand repository (`git -C C:\projects\<repo> push -u origin main`).

<!-- SC_SKILL_SUBDOMAIN_SOP_START -->
---

## 7. STANDALONE SUBDOMAIN -> `sc_web` MULTI-DOMAIN PROPAGATION SOP (MANDATORY WORKFLOW)

Whenever the user introduces a newly created or upgraded standalone website on a subdomain/sub-path (e.g., `https://<brand-or-corp>.sistarcompany.com/`), execute the following **5-Step Propagation Engineering Workflow**:

### Step 1. Deep Source & Taxonomy Analysis
1. Inspect the standalone website's local repository (`C:\projects\<repo>`) or live structure to extract its verified identity, technology stack, product/solution lineup, B2B revenue mechanics, and subpage URLs.
2. Inspect the current L1, L2 (`🔸`), and L3 (`▫️`) folder trees of the target `sc_web` repositories (`intelligence-core`, `biz-galaxy`, `scarlet-ai`, `qubit-biz`, `biz-hub`, `sc-sistarcompany` [including `connect` & Tier-B corporations], `challengers`, `partnership`, `ir-pitchdeck`, `media`, `biz-directory`).
3. Enforce strict terminology hygiene—specifically keeping **`Cosmo Seed™`** (the universal `Qubit Algorithm™` business model framework) strictly distinct from **`CosmoSeed Inc.`** (`cosmoseed.sistarcompany.com`, the dedicated AI Farming Intelligence company).

### Step 2. L2 / L3 Folder Creation, Renaming & Decision Rules
- **When to Create/Update L3 (`▫️`) vs. L2 (`🔸`):**
  - **`biz-galaxy`:** Create an **L3 (`0X_<slug>`)** under an existing L2 vertical if it is a sub-brand/line within that industry (e.g., under `02_sispet--petfood-general`); create or upgrade a dedicated **L2 (`XX_<slug>`)** (and optional L3 subpages beneath it) if it is an independent vertical company (e.g., `CosmoSeed Inc.`). Update sibling L2 pages where cross-vertical supply synergy exists.
  - **`scarlet-ai` & `qubit-biz`:** Map to existing value-chain L2 categories first—creating a new **L3 (`0X_<slug>`)** monograph or upgrading an existing matching L3 page; create a new L2 category folder only when the domain introduces a value-chain pillar not covered by current L2s.
  - **`intelligence-core`:** Place the underlying AI/sensor/agent/robotics engine as a new **L3 (`0X_<slug>`)** under the matching L2 tech pillar (or enrich the matching L2/L3 tech specs; add a new L2 + L3 if a brand-new core AI pillar is required).
  - **`biz-hub` & `sc-sistarcompany` (+ `partnership`, `ir-pitchdeck`, `challengers`, `media`):** Create an L3 page or enrich relevant L1/L2 sections wherever shared infrastructure, corporate architecture, export origination, partner onboarding, or spin-off IR applies.
  - **`connect` (`sc-sistarcompany/connect/index.html`):** Add clean external link entries (`target="_blank"`) under `▫ sistar family sites` (and `▫ sistar intelligences/ apps` for AI platforms/apps).
- **Strict Folder Hygiene:** Every newly created or renamed L2/L3 folder MUST use two-digit ordering prefixes (`01_...`, `02_...`), contain `index.html` and `./storage/` (with locally stored visuals—zero fragile hotlinks), and follow `build_nav_new.ps1` slug conventions (`-` -> space, `--` -> `: `, `+` -> `/`, `~` -> `-`).

### Step 3. Mandatory Top Live-Portal Jump Links on `sc_web` Pages
Every newly created or upgraded page in **`biz-galaxy`**, **`scarlet-ai`**, **`qubit-biz`**, **`biz-hub`**, and **`intelligence-core`** dedicated to a standalone website MUST feature both standard jump components at the top of `<main class="sc-monograph">`:
1. **Top-Right Action Button** inside `.sc-top-bar > .sc-action-btns`:
   `<!-- SC_LIVE_JUMP_BTN_START --><a class="sc-btn-live-jump" href="https://<subdomain>.sistarcompany.com/" target="_blank" rel="noopener noreferrer">Official Site: <subdomain>.sistarcompany.com &#8599;</a><!-- SC_LIVE_JUMP_BTN_END -->`
2. **Slim Launch Banner** directly below `<header>` / `<h1>`:
   `<!-- SC_LIVE_JUMP_BANNER_START --><aside class="sc-live-jump-banner">...</aside><!-- SC_LIVE_JUMP_BANNER_END -->` linking directly to the standalone portal (or its matching deep page such as `/technology`, `/platform`, `/solutions`, `/investors`).

### Step 4. Navigator Rebuild, Static Translation & GitHub Sync (Mandatory Atomic Finish)
After creating, renaming, or updating any folders/HTMLs across `sc_web`:
1. Run `C:\projects\sc_web\common_assets\build_nav_new.ps1` so `nav_new.js` reflects every new/renamed L2 & L3 folder across all 12 domains.
2. Update `common_assets\sc_translations.js` for all newly added English headings, banners, and prose (via `node "C:\projects\sc_web\common_assets\update_translations.js" <domain> ko` and/or structured 5-language static dictionary entries).
3. Run `C:\projects\sc_web\common_assets\sync_all.ps1` to auto-pin `master_prd.md` & `master_skill.md`, mirror `common_assets` across all 12 public repositories, and commit/push every modified domain repository to GitHub.
<!-- SC_SKILL_SUBDOMAIN_SOP_END -->
