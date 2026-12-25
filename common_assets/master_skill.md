# *SC WEB MASTER SKILL & ENTERPRISE DESIGN SYSTEM (`master_skill.md` — v7.0)

> **PURPOSE & SCOPE (12 `sc_web` DOMAINS & SUBFOLDERS):**
> Synthesizes proven open-source frontend engineering skills (*Anthropic `frontend-design`*, *Vercel `web-interface-guidelines`*, *`web-design-engineer`*, and *`ui-ux-pro-max`*) into a bespoke design and engineering constitution for `*sc - sistar company`.
> - **Default Scope:** Applies to the **12 public repositories** inside `C:\projects\sc_web\` (`sc-sistarcompany`, `qubit-algorithm`, `intelligence-core`, `scarlet-ai`, `qubit-biz`, `biz-galaxy`, `biz-hub`, `biz-directory`, `challengers`, `partnership`, `ir-pitchdeck`, `media`) and their L2/L3 subfolders via `C:\projects\sc_web\common_assets\`.
> - **Preserved Core Infrastructure:** Left navigator (`#sc-left-nav` `236px` / `64px`), top interactive route breadcrumb (`<p class="sc-route">`), folder-driven menu builder (`build_nav_new.ps1`), pre-built static 6-language dictionary (`sc_translator.js` + `sc_translations.js`), Tier-B standalone corporate MPAs (`sistar-korea`, `sistar-bh-korea`, `pt-sistar-indonesia`), and `sync_all.ps1` GitHub mirroring remain structurally intact. `mgnt` remains isolated.

---

## 1. CONCEPT A: QUANTUM EDITORIAL LIGHT MODE & BREATHING-ROOM LAYOUT

### 1.1 Light-Mode Canvas & Surface Hierarchy
- **Porcelain Light Mode (No Heavy Full-Page Pastel Wash):**
  - Primary Page Canvas: `#FAFBFD` (Warm Architectural Porcelain) transitioning cleanly from a subtle top-of-page ambient aurora glow (`10%–14%` opacity soft radial wash in the top `440px` only) into pure light surfaces so photographs and infographics render with accurate, unmudded natural colors.
  - Elevated Card & Table Surface: `#FFFFFF` with crisp `1px solid #E2E8F0` structural hairlines and soft ambient elevation (`0 6px 24px rgba(15, 23, 42, 0.04)`).
  - Secondary Band Surface: `#F3F6FA` for alternating visual rhythm and callout containers.
  - Primary Ink & Accents: Deep Slate Ink (`#0F172A`), Editorial Body Ink (`#334155`), Muted Caption (`#64748B`), Sistar Emerald (`#168765` / `#0F5132`), Signal Navy (`#0F172A`).
- **Frosted Light Left Navigator & Enhanced Bottom Footer:**
  - `#sc-left-nav` uses a clean frosted light-slate glass surface (`rgba(248, 250, 252, 0.92)`, `backdrop-filter: blur(20px)`).
  - **Navigator Bottom Tagline:** Directly above the email-copy and social icons in `.sc-nav-bottom`, display the single-line identity label:
    `* sc - sistar company : ai, international` (`class="sc-nav-tagline notranslate" translate="no"`), hidden cleanly when the sidebar is folded.

### 1.2 Generous Breathing Room (Anti-Crowding Typography Rules)
- **Eliminate Visual Compression:** Never pack dense walls of text without visual pauses. Enforce comfortable whitespace so B2B partners and investors read without psychological fatigue:
  - Main Container (`.sc-monograph`): `max-width: min(1320px, 94%)`, generous padding (`clamp(48px, 6vh, 80px) clamp(28px, 5vw, 76px) 120px`).
  - Body Copy Rhythm: `font-size: 1.02rem`, relaxed `line-height: 1.80`, paragraph bottom spacing `1.25rem`, optimal reading measure, and `tabular-nums` on financial/KPI metrics.
  - Section Separation: Minimum `52px–72px` vertical rhythm between major chapters/sections; `26px–34px` internal card padding; `24px–32px` grid gaps.
  - Alternate prose blocks with real-world photography and structured infographics every 1–2 scrolls.

---

## 2. ANTI-AI-SLOP PHOTOREALISTIC IMAGE & WATERMARK PROTOCOL

### 2.1 Authentic Real-World Photography Mandate (Zero Artificial "AI Look" & Practical Object Focus)
- **Natural Operational Realism (Avoid Repetitive Boardroom Meetings):** Blend functional real-world facilities, equipment, ports, and product hardware with candid, natural on-site human activity (engineers, technicians, veterinarians, logistics crews, and field specialists working hands-on at realistic scale). Never artificially strip people out of every scene, and avoid repetitive staged conference-table / boardroom meeting stock clichés.
- **Strictly Forbidden Visual Clichés:**
  - Avoid glowing wireframe brains, floating neon holograms, cyberpunk purple/cyan lighting, plastic/wax skin textures, sci-fi control rooms, distorted hands, or garbled fake signage text.
- **Required Documentary & Editorial Realism:**
  - Every generated or web-sourced image must look like an authentic, natural-light photograph shot on a professional full-frame camera (35mm / 50mm editorial lens, natural depth of field, realistic architectural materials, real container terminals, real ISO cleanrooms, real veterinary clinics, real executive boardrooms, real smart greenhouses and logistics hubs).
  - **Context-Matched Image Count (3–5 Generated + 3–5 Curated Real Photos):** Adapt image quantity organically to each page's length, density, and narrative—typically **3 to 5 bespoke generated photographs** paired with **3 to 5 curated real-world photographs** per page (avoid mechanical padding where unnecessary, and match every image directly to the adjacent copy).
  - **Local `./storage/` Rule:** Store all page images inside that specific page folder's `./storage/` directory using descriptive filenames (`./storage/<slug>-01.jpg`) and relative HTML paths.

### 2.2 Strict Anti-Duplication Concept Registry
- Never generate or reuse repetitive concepts (e.g., repeating the same handshake, same generic server rack, or same port crane angle across pages).
- Maintain `C:\projects\sc_web\_backups\tools\image_concept_registry.json` recording each image's SHA-256 hash, target page, and distinct visual subject so every page across the 20-stage upgrade owns unique visual storytelling.

### 2.3 Watermark Pill-Badge Stamping (`*sc- sistar company`)
- Workflow for generated images:
  1. Generate realistic photographs -> User saves images into `Downloads`.
  2. Run `C:\projects\sc_web\_backups\tools\stamp_sc_watermark.ps1` to move/process images into the target page's `./storage/` folder.
  3. The script automatically places a **dark slate-navy pill badge (`#0F172A`, rounded capsule) with crisp white `*sc- sistar company` text** directly over the bottom-right Gemini diamond watermark area, turning every generated asset into a clean official corporate press photograph.

---

## 3. DIVERSE INFOGRAPHIC ARCHITECTURE (`notranslate` MANDATE)

- **Multi-Form Data Visualization (No Monotonous Repetition):** Mix and match infographic formats across sections according to what best clarifies the message:
  1. **Bento KPI & Metric Boards (`.sc-info-bento`):** Asymmetric multi-card grids combining headline figures, unit-economics badges, and micro trend indicators.
  2. **Connected Process & Value-Chain Flows (`.sc-info-flow`):** Step-by-step operational pipelines (`01 -> 02 -> 03 -> 04`) showing simultaneous $t=0$ clearing, R&D-to-export handoffs, or nocturnal AI schedules.
  3. **Comparative Visual Bar Matrices (`.sc-info-compare`):** Side-by-side visual progress/compression bars contrasting Legacy Linear Trade vs. `*SC` Autonomous Execution.
  4. **Layered System & Hub Topologies (Clean Light/Slate Inline SVG & `.sc-info-matrix`):** Crisp architectural diagrams for the 6-Layer/12-Domain constellation, 8 global hubs, and 15 Founder Projects.
  5. **Editorial Photo + Telemetry Callout Cards (`.sc-info-photo-hud`):** Real-world facility/logistics photography paired with structured operational data captions.
- **Translation Isolation Rule:** Wrap every infographic block and inline `<svg>` with `class="... notranslate" translate="no"` so static multi-language switching (`en kr id vn cn jp`) keeps infographic geometry and alignment intact while translating surrounding editorial headings and prose.

---

## 4. CENTRALIZED `common_assets` GOVERNANCE, SEO & SYNC RULES

1. **Zero Per-Page Global UI Hacks:** Never inject inline CSS overriding `#sc-left-nav`, `.sc-l1-link`, `.sc-lang-bar`, sidebar widths (`236px` / `64px`), or `main { opacity: 0; }` inside individual HTML files.
2. **AI Discoverability & GEO (`Schema.org` JSON-LD):** Keep semantic HTML5 landmarks (`<main>`, `<article>`, `<section>`, `<figure>`, `<figcaption>`, `<table>`), `<link rel="canonical">`, and `<script type="application/ld+json">` in every page `<head>`.
3. **Pre-Built Static 6-Language Translation:** Update `common_assets\sc_translations.js` incrementally via `node "C:\projects\sc_web\common_assets\update_translations.js" <domain> ko` (never runtime Google Translate widgets). Preserve proprietary brand identifiers in English (`*sc`, `SISTAR Company`, `Qubit Algorithm™`, `Cosmo Seed™`, `CosmoSeed Inc.`, `Intelligence-Core`, `Scarlet-AI`, `Qubit-Biz`, `SISTAR MedIX`, `sisPet`, `PT. SISTAR Indonesia`).
4. **Clean Backup Isolation & Atomic Sync:** Never create backup/temp folders inside `common_assets\` (use `C:\projects\sc_web\_backups\`). After structural or visual updates, run `build_nav_new.ps1` and `sync_all.ps1` to mirror `common_assets` and push all modified repositories to GitHub.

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

<!-- SC_SKILL_V7_VISUAL_QA_START -->
---

## 8. CONCEPT A LIGHT EDITORIAL, DIRECT-JUMP `▫️` ICON & ZERO-DUPLICATE PHOTO GOVERNANCE (v7.0)

### 8.1 Concept A Light Editorial Canvas & Contrast Guardrails (`common_new.css`)
1. **Light Mode Across All L1 / L2 / L3 Monographs:** Every monograph page across the 12 public domains uses the **Concept A Light Editorial** palette (`--sc-canvas: #fafbfd`, crisp `#ffffff` / `#f8fafc` cards with `1px solid #cbd5e1` borders, `#0f172a` headings, `#334155` body prose, and `#0f766e` / `#168765` emerald accents). Never introduce legacy dark-mode `<style>` blocks (`#090d16`, `#0a0b10`) or white text on translucent white backgrounds.
2. **Intentional Dark Component Protection:** Only designated high-contrast dark components (`.sc-infographic.slate-dark`, `.sc-live-jump-banner`, interactive simulator output panels `[class*="-sim-out"]`, and `.sc-table thead`) use deep slate (`#0f172a`) backgrounds, with explicit `#ffffff` headings and `#cbd5e1` sub-copy. Horizontal comparison bars (`.sc-cmp-fill`) must always use `min-width: fit-content` and `white-space: normal` so white label text never spills onto light tracks.
3. **Unified 6-Language Enterprise Footer (`sc_translator.js`):** Automatically mounted at the bottom of `main.sc-monograph` across all monograph pages (excluding the compact `biz-directory` database app) and synchronized instantaneously across `en / kr / id / vn / cn / jp`.

### 8.2 Navigator Direct-Site Icon Rule (`build_nav_new.ps1` Single Source of Truth)
- Standard 2nd-level (`L2`) category folders inside `sc_web` use `🔸` (`\uD83D\uDD38`).
- Every 3rd-level (`L3`) leaf page AND **every 2nd-level entry with `ext = $true` that jumps directly to a standalone external website/sub-portal in a new tab** (`sistar-korea`, `sistar-bh-korea`, `pt-sistar-indonesia`, `sistar-vietnam`, `02_proposals-for-partnership`) MUST be compiled directly with **`▫️` (`\u25AB\uFE0F`)** inside `common_assets\build_nav_new.ps1`—never via per-page CSS or runtime DOM patches.

### 8.3 Authentic Brand Vault Priority, Watermark Pill Badge & Zero-Duplicate SHA-256 Rule
1. **Official Brand Vault Priority:** When illustrating `biz-galaxy`, `scarlet-ai`, or `biz-hub` pages featuring *SC brands, always pull authentic product/package/field photography first from `C:\projects\sispet`, `C:\projects\sistar-medix`, `C:\projects\cosmoseed`, and standalone corporate portals before using general documentary imagery.
2. **Anti-AI-Slop Documentary Standard:** All photographs must be bright, natural-daylight documentary, laboratory, manufacturing, clinical, or architectural photography (`>=28KB`, `>=600px` wide, landscape/studio aspect). Never use glowing AI brains, neon purple/cyan sci-fi graphics, or generic boardroom handshake stock photos.
3. **Mandatory Watermark & Zero Duplicate Hashes:** Stamp every newly added local image in `./storage/` with the bottom-right navy pill badge (`*sc- sistar company` via `_backups\tools\stamp_sc_watermark.ps1`) and verify **0 duplicate SHA-256 image hashes** across all 12 public domains before pushing to GitHub.
<!-- SC_SKILL_V7_VISUAL_QA_END -->

