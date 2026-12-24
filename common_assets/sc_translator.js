(function () {
  var LANG_MAP = {
    en: "en",
    kr: "ko",
    id: "id",
    vn: "vi",
    cn: "zh-CN",
    jp: "ja"
  };
  var LANG_LIST = ["en", "kr", "id", "vn", "cn", "jp"];

  function getBaseAssetsPath() {
    var p = location.pathname.replace(/\\/g, "/");
    if (location.protocol === "file:") {
      var idxMgnt = p.toLowerCase().indexOf("/mgnt/");
      if (idxMgnt !== -1) return "file://" + p.substring(0, idxMgnt + 6) + "common_assets/";
      var idxWeb = p.toLowerCase().indexOf("/sc_web/");
      if (idxWeb !== -1) return "file://" + p.substring(0, idxWeb + 8) + "common_assets/";
      return "./common_assets/";
    }
    return "/common_assets/";
  }

  function injectLangStyles() {
    if (document.getElementById("sc-lang-bar-styles")) return;
    var style = document.createElement("style");
    style.id = "sc-lang-bar-styles";
    style.textContent = [
      "#sc-left-nav .sc-lang-bar {",
      "  display: flex !important;",
      "  align-items: center !important;",
      "  gap: 13px !important;",
      "  padding: 6px 18px 12px 18px !important;",
      "  margin: 0 !important;",
      "  border-bottom: 1px solid rgba(15, 23, 42, 0.08) !important;",
      "  font-family: 'Space Grotesk', 'Inter', sans-serif !important;",
      "  font-size: 13.5px !important;",
      "  line-height: 1.2 !important;",
      "  user-select: none !important;",
      "}",
      "body.sc-nav-folded #sc-left-nav .sc-lang-bar {",
      "  display: none !important;",
      "}",
      "#sc-left-nav .sc-lang-bar .sc-lang-btn {",
      "  cursor: pointer !important;",
      "  color: #475569 !important;",
      "  font-weight: 500 !important;",
      "  text-decoration: none !important;",
      "  padding: 2px 1px 4px 1px !important;",
      "  border-bottom: 2px solid transparent !important;",
      "  transition: all 0.15s ease !important;",
      "  text-transform: lowercase !important;",
      "  background: transparent !important;",
      "  border-top: none !important; border-left: none !important; border-right: none !important;",
      "}",
      "#sc-left-nav .sc-lang-bar .sc-lang-btn:hover {",
      "  color: #0f172a !important;",
      "}",
      "#sc-left-nav .sc-lang-bar .sc-lang-btn.active {",
      "  color: #0f5132 !important;",
      "  font-weight: 700 !important;",
      "  border-bottom: 2px solid #0f5132 !important;",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function ensureLangBarInNav() {
    injectLangStyles();
    var nav = document.getElementById("sc-left-nav");
    if (!nav) return false;

    var existing = nav.querySelector(".sc-lang-bar");
    if (existing) return true;

    var bar = document.createElement("div");
    bar.className = "sc-lang-bar notranslate";
    bar.setAttribute("translate", "no");

    var currentLang = "en";
    try { currentLang = (localStorage.getItem("sc_lang") || "en").toLowerCase(); } catch (e) {}
    if (!LANG_MAP[currentLang]) currentLang = "en";

    for (var i = 0; i < LANG_LIST.length; i++) {
      var code = LANG_LIST[i];
      var btn = document.createElement("span");
      btn.className = "sc-lang-btn" + (code === currentLang ? " active" : "");
      btn.setAttribute("data-sc-lang", code);
      btn.textContent = code;
      bar.appendChild(btn);
    }

    var headerEl = nav.querySelector(".sc-nav-header, .sc-brand-header, .nav-header, header") || nav.firstElementChild;
    if (headerEl && headerEl.nextSibling) {
      nav.insertBefore(bar, headerEl.nextSibling);
    } else if (headerEl) {
      nav.appendChild(bar);
    } else {
      nav.insertBefore(bar, nav.firstChild);
    }
    return true;
  }

  function normalizeText(str) {
    if (!str) return "";
    return str
      .replace(/\u00a0/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Canonical key strips all punctuation/spaces/symbols so minor HTML tag boundary or quote differences NEVER break lookup
  function canonicalKey(str) {
    if (!str) return "";
    return str.toLowerCase().replace(/[^a-z0-9]+/g, "");
  }

  var exactDictCache = null;
  var canonDictCache = null;
  function ensureCaches() {
    if (exactDictCache && canonDictCache) return;
    var raw = window.SC_TRANSLATIONS || {};
    exactDictCache = {};
    canonDictCache = {};
    var keys = Object.keys(raw);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var val = raw[k];
      exactDictCache[normalizeText(k)] = val;
      var ck = canonicalKey(k);
      if (ck.length >= 4) {
        canonDictCache[ck] = val;
      }
    }
  }

  function applyStaticTranslations(uiLang) {
    var targetCode = LANG_MAP[uiLang] || "en";
    var root = document.querySelector("main") || document.body;
    if (!root) return;

    var selector = "h1, h2, h3, h4, h5, h6, p, li, td, th, figcaption, blockquote, a, button, span, div";
    var elements = root.querySelectorAll(selector);
    ensureCaches();

    for (var i = 0; i < elements.length; i++) {
      var el = elements[i];
      if (el.closest("#sc-left-nav") || el.closest(".notranslate") || el.closest("[translate='no']") || el.closest("svg") || el.closest("pre")) continue;
      if (el.classList && (el.classList.contains("notranslate") || el.classList.contains("sc-route") || el.classList.contains("sc-kpi-val"))) continue;

      // 이미 상위 원자 블록(p, li, td, th, h1~h6, blockquote, figcaption)이 번역 처리된 경우 내부 자식 태그(strong, code, span 등)는 건너뛰어 덮어쓰기 충돌 방지
      var parentTranslated = el.parentElement ? el.parentElement.closest("[data-sc-translated='1']") : null;
      if (parentTranslated && parentTranslated !== el) continue;

      // 내부에 다른 블록 요소가 들어있는 컨테이너(div, section 등)는 건너뛰고 실제 텍스트 블록만 타겟팅
      if (el.querySelector("article, section, div, table, thead, tbody, tr, ul, ol, p, li, td, th, h1, h2, h3, h4, h5, h6, blockquote, figcaption, svg, pre")) continue;

      if (!el.hasAttribute("data-sc-orig-html")) {
        var normOrig = normalizeText(el.textContent || "");
        if (!normOrig || normOrig.length < 2) continue;
        el.setAttribute("data-sc-orig-html", el.innerHTML);
        el.setAttribute("data-sc-norm-key", normOrig);
        el.setAttribute("data-sc-canon-key", canonicalKey(normOrig));
      }

      if (targetCode === "en") {
        el.removeAttribute("data-sc-translated");
        var origHtml = el.getAttribute("data-sc-orig-html");
        if (origHtml !== null && el.innerHTML !== origHtml) {
          el.innerHTML = origHtml;
        }
      } else {
        var nKey = el.getAttribute("data-sc-norm-key");
        var cKey = el.getAttribute("data-sc-canon-key");
        var entry = exactDictCache[nKey] || (cKey ? canonDictCache[cKey] : null);
        if (entry && entry[targetCode]) {
          el.textContent = entry[targetCode];
          el.setAttribute("data-sc-translated", "1");
        }
      }
    }
  }

  function updateLangButtonsUI(activeLang) {
    ensureLangBarInNav();
    var btns = document.querySelectorAll("[data-sc-lang], .sc-lang-bar span, .sc-lang-bar a, .sc-lang-bar button, #sc-left-nav .lang-btn");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var code = (b.getAttribute("data-sc-lang") || b.textContent || "").trim().toLowerCase();
      if (LANG_MAP[code]) {
        if (code === activeLang) {
          b.classList.add("active");
        } else {
          b.classList.remove("active");
        }
      }
    }
  }

  window.scSetLanguage = function (langCode) {
    var code = (langCode || "en").toLowerCase().trim();
    if (!LANG_MAP[code]) code = "en";
    try { localStorage.setItem("sc_lang", code); } catch (e) {}
    updateLangButtonsUI(code);
    if (code === "en") {
      applyStaticTranslations("en");
      return;
    }
    ensureDictionaryLoaded(function () {
      applyStaticTranslations(code);
    });
  };

  var dictLoading = false;
  function ensureDictionaryLoaded(cb) {
    if (window.SC_TRANSLATIONS) {
      cb();
      return;
    }
    if (dictLoading) {
      var timer = setInterval(function () {
        if (window.SC_TRANSLATIONS) {
          clearInterval(timer);
          cb();
        }
      }, 60);
      return;
    }
    dictLoading = true;
    var s = document.createElement("script");
    s.src = getBaseAssetsPath() + "sc_translations.js?v=" + Date.now();
    s.onload = function () { cb(); };
    document.head.appendChild(s);
  }

  function bindNavLangClicks() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t) return;
      var btn = t.closest("[data-sc-lang]") || t;
      var txt = (btn.getAttribute("data-sc-lang") || btn.textContent || "").trim().toLowerCase();
      if (LANG_MAP[txt] && (btn.closest("#sc-left-nav") || btn.closest(".sc-lang-bar"))) {
        e.preventDefault();
        e.stopPropagation();
        window.scSetLanguage(txt);
      }
    }, true);
  }

  function watchNavMount() {
    ensureLangBarInNav();
    var obs = new MutationObserver(function () {
      ensureLangBarInNav();
    });
    obs.observe(document.documentElement || document.body, { childList: true, subtree: true });
  }

    function initRouteBreadcrumbs() {
    var routes = document.querySelectorAll(".sc-route, .sc-eyebrow, .breadcrumb, .page-path");
    for (var i = 0; i < routes.length; i++) {
      var el = routes[i];
      if (el.querySelector(".sc-bc-wrap") || el.querySelector("a")) continue;
      var raw = (el.textContent || "").trim();
      if (!raw || raw.indexOf(" - ") === -1) continue;

      var parts = raw.split(/\s+-\s+/);
      if (parts.length < 2) continue;

      var wrap = document.createElement("span");
      wrap.className = "sc-bc-wrap notranslate";
      wrap.setAttribute("translate", "no");

      var total = parts.length;
      for (var j = 0; j < total; j++) {
        if (j > 0) {
          var sep = document.createElement("span");
          sep.className = "sc-bc-sep";
          sep.textContent = "-";
          wrap.appendChild(sep);
        }
        if (j < total - 1) {
          var upLevels = (total - 1) - j;
          var relHref = "";
          for (var k = 0; k < upLevels; k++) {
            relHref += "../";
          }
          relHref += "index.html";
          var a = document.createElement("a");
          a.className = "sc-bc-item";
          a.href = relHref;
          a.textContent = parts[j].trim();
          wrap.appendChild(a);
        } else {
          var curr = document.createElement("span");
          curr.className = "sc-bc-curr";
          curr.textContent = parts[j].trim();
          wrap.appendChild(curr);
        }
      }
      el.textContent = "";
      el.appendChild(wrap);
    }
  }
  function init() {
    initRouteBreadcrumbs();
    bindNavLangClicks();
    watchNavMount();
    var saved = "en";
    try { saved = localStorage.getItem("sc_lang") || "en"; } catch (e) {}
    updateLangButtonsUI(saved && LANG_MAP[saved] ? saved : "en");
    if (saved && saved !== "en" && LANG_MAP[saved]) {
      window.scSetLanguage(saved);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
;
/* === SC_PT_AUTOLINK_START === */
(function() {
  var PT_URL = "https://sistarcompany.com/pt-sistar-indonesia/";
  var PT_RE = /\bPT\.?\s+(?:SISTAR|Sistar)\s+Indonesia\b/g;
  function ensurePtLinksInMain() {
    if (location.pathname.toLowerCase().indexOf("pt-sistar-indonesia") !== -1) return;
    var root = document.querySelector("main");
    if (!root || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || n.nodeValue.indexOf("Indonesia") === -1) continue;
      PT_RE.lastIndex = 0;
      if (!PT_RE.test(n.nodeValue)) continue;
      var p = n.parentElement;
      if (!p) continue;
      if (p.closest("a, button, script, style, svg, textarea, option, #sc-left-nav, .sc-route, .sc-pt-sublink")) continue;
      nodes.push(n);
    }
    for (var i = 0; i < nodes.length; i++) {
      var tn = nodes[i];
      var par = tn.parentElement;
      if (!par) continue;
      // Ensure original English HTML cache is preserved before mutating translated text
      var frag = document.createElement("span");
      frag.innerHTML = tn.nodeValue.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(
        PT_RE,
        '<a href="' + PT_URL + '" target="_blank" rel="noopener noreferrer" class="sc-pt-link notranslate" style="color:inherit;text-decoration:underline;text-underline-offset:3px;">$&</a>'
      );
      while (frag.firstChild) par.insertBefore(frag.firstChild, tn);
      par.removeChild(tn);
    }
  }
  document.addEventListener("click", function(e) {
    var t = e.target;
    if (t && t.closest && (t.closest(".sc-lang-bar") || t.closest("[data-sc-lang]"))) {
      setTimeout(ensurePtLinksInMain, 60);
      setTimeout(ensurePtLinksInMain, 260);
    }
  }, true);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() { setTimeout(ensurePtLinksInMain, 120); });
  } else {
    setTimeout(ensurePtLinksInMain, 120);
  }
})();
/* === SC_PT_AUTOLINK_END === */

/* === SC_GLOBAL_FOOTER_V20_START === */
(function () {
  var GF_I18N = {
    en: {
      desc: "One Spark, Infinite Galaxifying — AI-Native Global Commerce, Bio-Health Manufacturing & Venture Holding across 8 Strategic Country Bases.",
      col1: "Direct Corporations & Live Portals",
      col2: "12-Domain Architecture Constellation",
      legal: "Dual-Track Ring-Fenced Governance across KR · ID · VN · SG · CN · JP · US · IN"
    },
    kr: {
      desc: "One Spark, Infinite Galaxifying — 8개국 전략 거점 기반의 AI-Native 글로벌 커머스·바이오헬스 제조·벤처 홀딩스.",
      col1: "직영 법인 및 독립 라이브 포털",
      col2: "12개 도메인 아키텍처 성좌",
      legal: "한 · 인니 · 베트남 · 싱가포르 · 중 · 일 · 미 · 인도 8개 거점 이중 방화벽 거버넌스"
    },
    id: {
      desc: "One Spark, Infinite Galaxifying — Holding Niaga Global AI-Native, Manufaktur Bio-Kesehatan & Ventura di 8 Negara Strategis.",
      col1: "Korporasi Langsung & Portal Live",
      col2: "Konstelasi Arsitektur 12-Domain",
      legal: "Tata Kelola Ring-Fenced Jalur Ganda di KR · ID · VN · SG · CN · JP · US · IN"
    },
    vn: {
      desc: "One Spark, Infinite Galaxifying — Tập đoàn Thương mại Toàn cầu AI-Native, Sản xuất Sinh học & Kiến tạo Dự án tại 8 Quốc gia.",
      col1: "Pháp nhân Trực thuộc & Cổng Thực thi",
      col2: "Chòm sao Kiến trúc 12 Tên miền",
      legal: "Quản trị cách ly pháp lý kép tại KR · ID · VN · SG · CN · JP · US · IN"
    },
    cn: {
      desc: "One Spark, Infinite Galaxifying — 覆盖八大战略国家的 AI 原生跨境贸易、生物健康制造与风险投资控股集团。",
      col1: "直营法人与独立商业门户",
      col2: "十二域名生态系统架构",
      legal: "韩 · 印尼 · 越 · 新 · 中 · 日 · 美 · 印 八大基地双轨隔离治理"
    },
    jp: {
      desc: "One Spark, Infinite Galaxifying — 8カ国戦略拠点を結ぶAIネイティブ国際貿易・バイオヘルス製造・ベンチャーホールディングス。",
      col1: "直営法人および独立ライブポータル",
      col2: "12ドメイン・アーキテクチャ星座",
      legal: "韓・印・越・星・中・日・米・印 8拠点デュアルトラック・ガバナンス"
    }
  };

  function getActiveCode() {
    try {
      var c = (localStorage.getItem("sc_lang") || "en").toLowerCase();
      return GF_I18N[c] ? c : "en";
    } catch (e) { return "en"; }
  }

  function updateFooterLang(code) {
    var t = GF_I18N[code] || GF_I18N.en;
    var elDesc = document.getElementById("sc-gf-desc");
    var elC1   = document.getElementById("sc-gf-c1");
    var elC2   = document.getElementById("sc-gf-c2");
    var elLeg  = document.getElementById("sc-gf-leg");
    if (elDesc) elDesc.textContent = t.desc;
    if (elC1)   elC1.textContent   = t.col1;
    if (elC2)   elC2.textContent   = t.col2;
    if (elLeg)  elLeg.textContent  = t.legal;
  }

  function mountGlobalFooter() {
    if (document.getElementById("sc-global-footer")) return;
    // Skip compact database app view in biz-directory root
    if (document.querySelector(".bd-filter-bar") || document.querySelector(".bd-list-box")) return;
    var main = document.querySelector("main.sc-monograph");
    if (!main || main.querySelector("footer")) return;

    var t = GF_I18N[getActiveCode()];
    var ft = document.createElement("footer");
    ft.id = "sc-global-footer";
    ft.className = "sc-global-footer notranslate";
    ft.setAttribute("translate", "no");
    ft.innerHTML =
      '<div class="sc-gf-grid">' +
        '<div>' +
          '<div class="sc-gf-brand">*sc - sistar company</div>' +
          '<p id="sc-gf-desc" style="margin:0 0 10px 0 !important;font-size:0.84rem;line-height:1.62;color:#475569;">' + t.desc + '</p>' +
          '<div style="font-family:'Space Grotesk',monospace;font-size:0.78rem;color:#0f766e;font-weight:600;">' +
            '<a href="mailto:sc@sistarcompany.com" style="color:#0f766e;text-decoration:none;">sc@sistarcompany.com</a> &bull; ' +
            '<a href="https://sistarcompany.com/connect/" style="color:#0f172a;text-decoration:none;">connect hub &rarr;</a>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div id="sc-gf-c1" class="sc-gf-col-title">' + t.col1 + '</div>' +
          '<div class="sc-gf-links">' +
            '<a href="https://sistarcompany.com/sistar-korea/" target="_blank" rel="noopener">SISTAR Korea &#8599;</a>' +
            '<a href="https://sistarcompany.com/sistar-bh-korea/" target="_blank" rel="noopener">SISTAR BH Korea &#8599;</a>' +
            '<a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank" rel="noopener">PT. SISTAR Indonesia &#8599;</a>' +
            '<a href="https://cosmoseed.sistarcompany.com/" target="_blank" rel="noopener">CosmoSeed Inc. &#8599;</a>' +
            '<a href="https://sistar-medix.sistarcompany.com/" target="_blank" rel="noopener">SISTAR MedIX &#8599;</a>' +
            '<a href="https://sispet.sistarcompany.com/" target="_blank" rel="noopener">sisPet Inc. &#8599;</a>' +
            '<a href="https://proposal.sistarcompany.com/" target="_blank" rel="noopener">Proposals &#8599;</a>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div id="sc-gf-c2" class="sc-gf-col-title">' + t.col2 + '</div>' +
          '<div class="sc-gf-links">' +
            '<a href="https://sistarcompany.com/">sistar company</a>' +
            '<a href="https://qubit-algorithm.sistarcompany.com/">qubit-algorithm</a>' +
            '<a href="https://intelligence-core.sistarcompany.com/">intelligence-core</a>' +
            '<a href="https://scarlet-ai.sistarcompany.com/">scarlet-ai</a>' +
            '<a href="https://qubit-biz.sistarcompany.com/">qubit-biz</a>' +
            '<a href="https://biz-galaxy.sistarcompany.com/">biz-galaxy</a>' +
            '<a href="https://biz-hub.sistarcompany.com/">biz-hub</a>' +
            '<a href="https://challengers.sistarcompany.com/">challengers</a>' +
            '<a href="https://partnership.sistarcompany.com/">partnership</a>' +
            '<a href="https://ir-pitchdeck.sistarcompany.com/">ir-pitchdeck</a>' +
            '<a href="https://biz-directory.sistarcompany.com/">biz-directory</a>' +
            '<a href="https://media.sistarcompany.com/">media</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="sc-gf-bottom">' +
        '<span>&copy; 2026 *SC (SISTAR Company / Signal Star Universe). All rights reserved.</span>' +
        '<span id="sc-gf-leg">' + t.legal + '</span>' +
      '</div>';

    main.appendChild(ft);
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("[data-sc-lang]") : null;
    if (btn) {
      var lang = (btn.getAttribute("data-sc-lang") || "en").toLowerCase();
      setTimeout(function () { updateFooterLang(lang); }, 20);
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountGlobalFooter);
  } else {
    mountGlobalFooter();
  }
})();
/* === SC_GLOBAL_FOOTER_V20_END === */
