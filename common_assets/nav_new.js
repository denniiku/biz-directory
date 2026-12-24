(function() {
  const isFile = location.protocol === 'file:';
  const isTouchDevice = () => window.innerWidth <= 768 || ('ontouchstart' in window) || navigator.maxTouchPoints > 0;

  function resolveUrl(repoFolder, subPath) {
    if (repoFolder === 'connect') return resolveUrl('sc-sistarcompany', 'connect');
    const cleanSub = subPath ? subPath.replace(/^\/+|\/+$/g, '') : '';
    if (isFile) {
      const fullPath = location.pathname.replace(/\\/g, '/');
      const idx = fullPath.toLowerCase().indexOf('/sc_web/');
      const base = idx !== -1 ? fullPath.substring(0, idx + 8) : '/C:/projects/sc_web/';
      return cleanSub ? 'file://' + base + repoFolder + '/' + cleanSub + '/index.html' : 'file://' + base + repoFolder + '/index.html';
    }
    const domain = repoFolder === 'sc-sistarcompany' ? 'https://sistarcompany.com' : 'https://' + repoFolder + '.sistarcompany.com';
    return cleanSub ? domain + '/' + cleanSub + '/' : domain + '/';
  }

  const MENU_STRUCTURE = [{"title":"sistar company","repo":"sc-sistarcompany","children":[{"title":"\uD83D\uDD38 *sc","path":"01_sc","items":[{"folder":"01_signal-star","title":"\u25AB\uFE0F signal star"},{"folder":"02_sistar-at-a-glance","title":"\u25AB\uFE0F sistar at a glance"},{"folder":"02_sistar-company","title":"\u25AB\uFE0F sistar company"},{"folder":"03_infographic-overview","title":"\u25AB\uFE0F infographic overview"},{"folder":"04_executive-summary","title":"\u25AB\uFE0F executive summary"},{"folder":"05_identity-signatures","title":"\u25AB\uFE0F identity signatures"},{"folder":"06_sc-4-pillars","title":"\u25AB\uFE0F sc 4 pillars"},{"folder":"07_sc-architecture","title":"\u25AB\uFE0F sc architecture"},{"folder":"08_paradigm-shift","title":"\u25AB\uFE0F paradigm shift"},{"folder":"09_sc-brochure","title":"\u25AB\uFE0F sc brochure"},{"folder":"10_founder-projects","title":"\u25AB\uFE0F founder projects"},{"folder":"11_sistar-crm","title":"\u25AB\uFE0F sistar crm"},{"folder":"12_sistar-heritage","title":"\u25AB\uFE0F sistar heritage"}]},{"title":"\uD83D\uDD38 sistar intl","path":"02_sistar-intl","items":[{"folder":"01_sc-korea","title":"\u25AB\uFE0F sc korea"},{"folder":"02_sc-indonesia","title":"\u25AB\uFE0F sc indonesia"},{"folder":"03_sc-vietnam","title":"\u25AB\uFE0F sc vietnam"},{"folder":"04_sc-singapore","title":"\u25AB\uFE0F sc singapore"},{"folder":"05_sc-china","title":"\u25AB\uFE0F sc china"},{"folder":"06_sc-japan","title":"\u25AB\uFE0F sc japan"},{"folder":"07_sc-usa","title":"\u25AB\uFE0F sc usa"},{"folder":"08_sc-india","title":"\u25AB\uFE0F sc india"}]},{"title":"\uD83D\uDD38 intl alliance","path":"03_intl-alliance","items":[{"folder":"01_intl-ai-trade-alliance","title":"\u25AB\uFE0F intl ai trade alliance"},{"folder":"02_intl-ai-data-alliance","title":"\u25AB\uFE0F intl ai data alliance"}]},{"title":"\uD83D\uDD38 sistar korea co. ltd.","path":"sistar-korea","ext":true,"items":[]},{"title":"\uD83D\uDD38 sistar bh korea co. ltd.","path":"sistar-bh-korea","ext":true,"items":[]},{"title":"\uD83D\uDD38 pt. sistar indonesia","path":"pt-sistar-indonesia","ext":true,"items":[]},{"url":"https://sistar.com.vn/","title":"\uD83D\uDD38 sistar vietnam inc.","path":"sistar-vietnam","ext":true,"items":[]}]},{"title":"qubit-algorithm","repo":"qubit-algorithm","children":[{"title":"\uD83D\uDD38 one spark galaxifying","path":"01_one-spark-galaxifying","items":[{"folder":"01_quantum-biz","title":"\u25AB\uFE0F quantum biz"},{"folder":"02_neural-mechanism","title":"\u25AB\uFE0F neural mechanism"},{"folder":"03_dual-engines","title":"\u25AB\uFE0F dual engines"},{"folder":"04_value-realization","title":"\u25AB\uFE0F value realization"},{"folder":"05_tri-layer-ai-architecture","title":"\u25AB\uFE0F tri layer ai architecture"},{"folder":"06_qubitos-core-engine","title":"\u25AB\uFE0F qubitos core engine"},{"folder":"07_ai-learning-pipeline","title":"\u25AB\uFE0F ai learning pipeline"},{"folder":"08_solve-challenges","title":"\u25AB\uFE0F solve challenges"},{"folder":"09_commercial-qubit-os","title":"\u25AB\uFE0F commercial qubit os"}]},{"title":"\uD83D\uDD38 cosmo seed biz models","path":"02_cosmo-seed-biz-models","items":[{"folder":"01_cross-projects","title":"\u25AB\uFE0F cross projects"},{"folder":"02_executive-model","title":"\u25AB\uFE0F executive model"},{"folder":"03_project-composition","title":"\u25AB\uFE0F project composition"},{"folder":"04_strategic-compression","title":"\u25AB\uFE0F strategic compression"},{"folder":"05_work-procedures-ai","title":"\u25AB\uFE0F work procedures ai"}]}]},{"title":"intelligence-core","repo":"intelligence-core","children":[{"title":"\uD83D\uDD38 sistar ai centers","path":"01_sistar-ai-centers","items":[{"folder":"01_ai-centers","title":"\u25AB\uFE0F ai centers"},{"folder":"02_command-center","title":"\u25AB\uFE0F command center"},{"folder":"03_analysis-center","title":"\u25AB\uFE0F analysis center"},{"folder":"04_media-center","title":"\u25AB\uFE0F media center"},{"folder":"05_learning-center","title":"\u25AB\uFE0F learning center"},{"folder":"06_community-center","title":"\u25AB\uFE0F community center"},{"folder":"07_data-center","title":"\u25AB\uFE0F data center"},{"folder":"08_browser-center","title":"\u25AB\uFE0F browser center"},{"folder":"09_risk-mgnt-center","title":"\u25AB\uFE0F risk mgnt center"},{"folder":"10_automation-center","title":"\u25AB\uFE0F automation center"}]},{"title":"\uD83D\uDD38 data intelligence","path":"02_data-intelligence","items":[{"folder":"01_data-factory","title":"\u25AB\uFE0F data factory"},{"folder":"02_browser-works","title":"\u25AB\uFE0F browser works"},{"folder":"03_ai-centers","title":"\u25AB\uFE0F ai centers"}]},{"title":"\uD83D\uDD38 exo brain rag","path":"03_exo-brain-rag","items":[{"folder":"01_rag-fine-tuning","title":"\u25AB\uFE0F rag fine tuning"},{"folder":"02_exo-brain","title":"\u25AB\uFE0F exo brain"},{"folder":"03_ai-secretary","title":"\u25AB\uFE0F ai secretary"}]},{"title":"\uD83D\uDD38 biz intelligence","path":"04_biz-intelligence","items":[{"folder":"01_erp","title":"\u25AB\uFE0F erp"},{"folder":"02_intelligence-on-tab-hr","title":"\u25AB\uFE0F intelligence on tab hr"},{"folder":"03_work-automation","title":"\u25AB\uFE0F work automation"},{"folder":"04_project-generator","title":"\u25AB\uFE0F project generator"}]},{"title":"\uD83D\uDD38 commerce trade engine","path":"05_commerce-trade-engine","items":[{"folder":"01_ai-commerce","title":"\u25AB\uFE0F ai commerce"},{"folder":"02_ai-trade-intl","title":"\u25AB\uFE0F ai trade intl"},{"folder":"03_dynamic-pricing-fce","title":"\u25AB\uFE0F dynamic pricing fce"},{"folder":"04_bnpl-fce","title":"\u25AB\uFE0F bnpl fce"},{"folder":"05_open-accounts-sales","title":"\u25AB\uFE0F open accounts sales"},{"folder":"06_smart-logistics","title":"\u25AB\uFE0F smart logistics"},{"folder":"07_space-share-warehousing","title":"\u25AB\uFE0F space share warehousing"},{"folder":"08_physical-ai-robotics","title":"\u25AB\uFE0F physical ai robotics"},{"folder":"09_sisfarm-verify-field-ai","title":"\u25AB\uFE0F sisfarm verify field ai"}]},{"title":"\uD83D\uDD38 agent creation forge","path":"06_agent-creation-forge","items":[{"folder":"01_agent-builder","title":"\u25AB\uFE0F agent builder"},{"folder":"02_web-builder","title":"\u25AB\uFE0F web builder"},{"folder":"03_money-making-designs","title":"\u25AB\uFE0F money making designs"},{"folder":"04_brand-new-online-delights","title":"\u25AB\uFE0F brand new online delights"},{"folder":"05_brand-new-ai-delights","title":"\u25AB\uFE0F brand new ai delights"},{"folder":"06_agentic-farming-state-bus","title":"\u25AB\uFE0F agentic farming state bus"}]}]},{"title":"scarlet-ai","repo":"scarlet-ai","children":[{"title":"\uD83D\uDD38 ai global trade","path":"01_ai-global-trade","items":[{"folder":"01_intl-ai-trading-platform","title":"\u25AB\uFE0F intl ai trading platform"},{"folder":"02_b2b","title":"\u25AB\uFE0F b2b"},{"folder":"03_tech-trade-intl","title":"\u25AB\uFE0F tech trade intl"},{"folder":"04_origin-verified-bio-trade","title":"\u25AB\uFE0F origin verified bio trade"}]},{"title":"\uD83D\uDD38 ai marketplaces","path":"02_ai-marketplaces","items":[{"folder":"01_ai-commerce-platform","title":"\u25AB\uFE0F ai commerce platform"},{"folder":"02_mall-sistv","title":"\u25AB\uFE0F mall.sisTV"},{"folder":"03_robot-market","title":"\u25AB\uFE0F robot market"},{"folder":"04_raas-and-3d-spatial-displays","title":"\u25AB\uFE0F raas & 3d spatial displays"}]},{"title":"\uD83D\uDD38 demand resell engine","path":"03_demand-resell-engine","items":[{"folder":"01_siscart","title":"\u25AB\uFE0F siscart"},{"folder":"02_resell","title":"\u25AB\uFE0F resell"},{"folder":"03_zero-wastage","title":"\u25AB\uFE0F zero wastage"}]},{"title":"\uD83D\uDD38 o2o fulfillment","path":"04_o2o-fulfillment","items":[{"folder":"01_fulfillment-on-demand","title":"\u25AB\uFE0F fulfillment on demand"},{"folder":"02_mint-colored","title":"\u25AB\uFE0F mint colored"}]}]},{"title":"qubit-biz","repo":"qubit-biz","children":[{"title":"\uD83D\uDD38 enterprise os","path":"01_enterprise-os","items":[{"folder":"01_can-ceo-action-note","title":"\u25AB\uFE0F can ceo action note"},{"folder":"02_qubit-erp","title":"\u25AB\uFE0F qubit erp"},{"folder":"03_exo-brain","title":"\u25AB\uFE0F exo brain"},{"folder":"04_and-i","title":"\u25AB\uFE0F \u0026 I"},{"folder":"05_knowledge-networks","title":"\u25AB\uFE0F knowledge networks"}]},{"title":"\uD83D\uDD38 venture factory","path":"02_venture-factory","items":[{"folder":"01_qubit-web-builder","title":"\u25AB\uFE0F qubit web builder"},{"folder":"02_qubit-marketplace-work","title":"\u25AB\uFE0F qubit marketplace work"},{"folder":"03_robotics","title":"\u25AB\uFE0F robotics"},{"folder":"04_cosmoseed-inc-farm-orchestration","title":"\u25AB\uFE0F cosmoseed inc farm orchestration"}]},{"title":"\uD83D\uDD38 media engine","path":"03_media-engine","items":[{"folder":"01_qubit-star","title":"\u25AB\uFE0F qubit star"},{"folder":"02_qubit-marketing","title":"\u25AB\uFE0F qubit marketing"},{"folder":"03_qubit-affiliators-program","title":"\u25AB\uFE0F qubit affiliators program"},{"folder":"04_qubit-ads","title":"\u25AB\uFE0F qubit ads"},{"folder":"05_qubit-planet-games","title":"\u25AB\uFE0F qubit planet games"}]},{"title":"\uD83D\uDD38 quantum banks","path":"04_quantum-banks","items":[{"folder":"01_qubit-banks","title":"\u25AB\uFE0F qubit banks"},{"folder":"02_time-bank-space-bank-idea-bank","title":"\u25AB\uFE0F time bank space bank idea bank"},{"folder":"03_petfood-bank","title":"\u25AB\uFE0F petfood bank"},{"folder":"04_idle-farmland-space-bank","title":"\u25AB\uFE0F idle farmland space bank"}]}]},{"title":"biz-galaxy","repo":"biz-galaxy","children":[{"title":"\uD83D\uDD38 sistar mind company","path":"01_sistar-mind-company","items":[{"folder":"01_sistar-mind-company","title":"\u25AB\uFE0F sistar mind company"},{"folder":"02_mind-navi","title":"\u25AB\uFE0F mind navi"},{"folder":"03_nfq","title":"\u25AB\uFE0F nfq"},{"folder":"05_mind-test","title":"\u25AB\uFE0F mind test"}]},{"title":"\uD83D\uDD38 sispet: petfood general","path":"02_sispet--petfood-general","items":[{"folder":"01_scarlett-the-cat","title":"\u25AB\uFE0F scarlett the cat"},{"folder":"02_forever-young-dog","title":"\u25AB\uFE0F forever young dog"},{"folder":"03_nbs","title":"\u25AB\uFE0F nbs"},{"folder":"04_dazzle","title":"\u25AB\uFE0F dazzle"},{"folder":"05_ca-korea","title":"\u25AB\uFE0F ca korea"}]},{"title":"\uD83D\uDD38 sistar medix: petclinic","path":"03_sistar-medix--petclinic","items":[{"folder":"01_sistar-medix","title":"\u25AB\uFE0F sistar medix"},{"folder":"02_chd-medics","title":"\u25AB\uFE0F chd medics"}]},{"title":"\uD83D\uDD38 aquasis: marine aquarium","path":"04_aquasis--marine-aquarium","items":[{"folder":"01_sis-marine","title":"\u25AB\uFE0F sis marine"}]},{"title":"\uD83D\uDD38 sisayurvedic: ayurveda","path":"05_sisayurvedic--ayurveda","items":[]},{"title":"\uD83D\uDD38 sistar edu: education","path":"06_sistar-edu--education","items":[{"folder":"01_edu-institute-knowledge-to-flex","title":"\u25AB\uFE0F edu institute knowledge to flex"},{"folder":"02_flexkids-ai","title":"\u25AB\uFE0F flexkids ai"}]},{"title":"\uD83D\uDD38 sismii: beauty","path":"07_sismii--beauty","items":[{"folder":"01_sis-proteins","title":"\u25AB\uFE0F sis proteins"},{"folder":"02_jave-nature-premium","title":"\u25AB\uFE0F jave nature premium"}]},{"title":"\uD83D\uDD38 sistar dx: diagnostics","path":"08_sistar-dx--diagnostics","items":[]},{"title":"\uD83D\uDD38 sispharm: livestock","path":"09_sispharm--livestock","items":[]},{"title":"\uD83D\uDD38 sisloa: apparel","path":"10_sisloa--apparel","items":[]},{"title":"\uD83D\uDD38 cosmoseed: agentic farm","path":"11_cosmoseed--agentic-farm","items":[{"folder":"01_sisfarm-the-agentic","title":"\u25AB\uFE0F sisfarm the agentic"},{"folder":"02_sisfarm-verify","title":"\u25AB\uFE0F sisfarm verify"},{"folder":"03_3d-living-twins-and-esg","title":"\u25AB\uFE0F 3d living twins & esg"}]}]},{"title":"biz-hub","repo":"biz-hub","children":[{"title":"\uD83D\uDD38 sistar & co","path":"01_sistar-and-co","items":[]},{"title":"\uD83D\uDD38 co brands","path":"02_co-brands","items":[]},{"title":"\uD83D\uDD38 tech build intl","path":"03_tech-build-intl","items":[{"folder":"01_cheongdo-agtech-testbed","title":"\u25AB\uFE0F cheongdo agtech testbed"}]},{"title":"\uD83D\uDD38 data factory intl","path":"04_data-factory-intl","items":[]},{"title":"\uD83D\uDD38 biz campaigns","path":"05_biz-campaigns","items":[{"folder":"01_zero-wastage-movement","title":"\u25AB\uFE0F zero wastage movement"},{"folder":"02_spirulina-circular-bio-esg","title":"\u25AB\uFE0F spirulina circular bio esg"}]},{"title":"\uD83D\uDD38 franchiseship","path":"06_franchiseship","items":[{"folder":"01_sistar-mint-colored-shop","title":"\u25AB\uFE0F sistar mint colored shop"},{"folder":"02_suu","title":"\u25AB\uFE0F suu"},{"folder":"03_iruka-is-back","title":"\u25AB\uFE0F iruka is back"},{"folder":"04_sistar-lp-my-neighbour-lifestyle","title":"\u25AB\uFE0F sistar lp my neighbour lifestyle"}]},{"title":"\uD83D\uDD38 nfq solutions","path":"07_nfq-solutions","items":[{"folder":"01_sistar-solutions","title":"\u25AB\uFE0F sistar solutions"}]}]},{"title":"biz-directory","repo":"biz-directory","children":[]},{"title":"challengers","repo":"challengers","children":[{"title":"\uD83D\uDD38 apply","path":"01_apply","items":[{"folder":"01_on-boarding","title":"\u25AB\uFE0F on boarding"},{"folder":"01_sistar-challengers-intl","title":"\u25AB\uFE0F sistar challengers intl"},{"folder":"01_team-sistar-company","title":"\u25AB\uFE0F team sistar company"},{"folder":"03_team-spirits","title":"\u25AB\uFE0F team spirits"}]},{"title":"\uD83D\uDD38 vibe working","path":"02_vibe-working","items":[{"folder":"01_task-modules","title":"\u25AB\uFE0F task modules"}]}]},{"title":"partnership","repo":"partnership","children":[{"title":"\uD83D\uDD38 connect","path":"01_connect","items":[]},{"url":"https://proposal.sistarcompany.com/","title":"\uD83D\uDD38 proposals for partnership","path":"02_proposals-for-partnership","ext":true,"items":[]}]},{"title":"ir-pitchdeck","repo":"ir-pitchdeck","children":[{"title":"\uD83D\uDD38 back us","path":"01_back-us","items":[]}]},{"title":"media","repo":"media","children":[{"title":"\uD83D\uDD38 sistar studio","path":"01_sistar-studio","items":[]},{"title":"\uD83D\uDD38 the sistar post","path":"02_the-sistar-post","items":[]}]},{"title":"connect","repo":"connect","children":[]}];

  function buildNavigator() {
    if (document.getElementById('sc-left-nav')) return;
    const isMobileInit = window.innerWidth <= 768;
    document.body.classList.remove('sc-nav-open', 'sc-nav-folded');
    document.body.classList.add(isMobileInit ? 'sc-nav-folded' : 'sc-nav-open');

    const nav = document.createElement('aside');
    nav.id = 'sc-left-nav';

    const searchIndex = [];
    let treeHtml = '';

    MENU_STRUCTURE.forEach(l1 => {
      const l1Url = resolveUrl(l1.repo, '');
      searchIndex.push({ title: l1.title, path: '1st Level Domain', url: l1Url });

      let l2Html = '';
      (l1.children || []).forEach(l2 => {
        const l2Url = l2.url ? l2.url : resolveUrl(l1.repo, l2.path);
        searchIndex.push({ title: l2.title, path: l1.title, url: l2Url });

        let l3Html = '';
        const l3Arr = Array.isArray(l2.items) ? l2.items : (l2.items ? [l2.items] : []);
        if (l3Arr.length > 0) {
          l3Html = '<div class="sc-l3-wrap"><div class="sc-l3-inner">' +
            l3Arr.map(it => {
              const l3Url = resolveUrl(l1.repo, l2.path + '/' + it.folder);
              searchIndex.push({ title: it.title, path: l1.title + ' > ' + l2.title, url: l3Url });
              return '<a class="sc-l3-link" href="' + l3Url + '">' + it.title + '</a>';
            }).join('') +
            '</div></div>';
        }

        l2Html += '<div class="sc-l2-item" data-l2="' + l2.path + '"><a class="sc-l2-link" href="' + l2Url + '"' + (l2.ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + l2.title + '</a>' + l3Html + '</div>';
      });

      treeHtml += '<div class="sc-l1-item" data-repo="' + l1.repo + '"><a class="sc-l1-link" href="' + l1Url + '">' + l1.title + '</a><div class="sc-l2-wrap"><div class="sc-l2-inner">' + l2Html + '</div></div></div>';
    });

    const homeUrl = resolveUrl('sc-sistarcompany', '');

    nav.innerHTML = '<div><div class="sc-nav-top"><a href="' + homeUrl + '" class="sc-brand-link"><span class="sc-brand-full">*sc - sistar company</span><span class="sc-brand-short">*sc</span></a><div class="sc-nav-actions"><button class="sc-plain-btn sc-search-btn" id="sc-search-btn" title="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.2" y2="16.2"></line></svg></button><button class="sc-plain-btn" id="sc-fold-btn" title="Toggle Menu"><svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg></button></div></div><div class="sc-search-wrap" id="sc-search-wrap"><input type="text" class="sc-search-input" id="sc-search-input" placeholder="Search universe..." autocomplete="off" /><div class="sc-search-dropdown" id="sc-search-dropdown"></div></div></div><div class="sc-nav-scroll" id="sc-nav-scroll">' + treeHtml + '</div><div class="sc-nav-bottom"><div class="sc-copy-toast" id="sc-copy-toast">Copied: sc@sistarcompany.com</div><div class="sc-nav-tagline notranslate" translate="no">* sc - sistar company : ai, international</div><div class="sc-nav-bottom-icons"><button class="sc-mono-icon" id="sc-copy-email" title="Copy sc@sistarcompany.com"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg></button><div class="sc-social-group"><a class="sc-mono-icon" href="https://youtube.com" target="_blank" rel="noopener" title="YouTube"><svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4"></rect><polygon points="10 9 15 12 10 15 10 9"></polygon></svg></a><a class="sc-mono-icon" href="https://instagram.com" target="_blank" rel="noopener" title="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a><a class="sc-mono-icon" href="https://x.com" target="_blank" rel="noopener" title="X"><svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20"></path></svg></a><a class="sc-mono-icon" href="https://threads.net" target="_blank" rel="noopener" title="Threads"><svg viewBox="0 0 24 24"><path d="M12 12c-2-2.5-5-2.5-5 0s3 2.5 5 0c2 2.5 5 2.5 5 0s-3-2.5-5 0z"></path><circle cx="12" cy="12" r="9"></circle></svg></a></div></div></div>';

    document.body.prepend(nav);

    // Restore open state on desktop only (on mobile, keep clean folded drawer)
    if (!isMobileInit) {
      try {
        const savedRepo = sessionStorage.getItem('sc_open_l1');
        const savedL2 = sessionStorage.getItem('sc_open_l2');
        const savedScroll = sessionStorage.getItem('sc_nav_scroll');
        if (savedRepo) {
          const activeL1 = nav.querySelector('.sc-l1-item[data-repo="' + savedRepo + '"]');
          if (activeL1) {
          activeL1.classList.add('is-open');
            if (savedL2) {
              const activeL2 = activeL1.querySelector('.sc-l2-item[data-l2="' + savedL2 + '"]');
              if (activeL2) activeL2.classList.add('is-open');
            }
          }
        }
        if (savedScroll) document.getElementById('sc-nav-scroll').scrollTop = parseInt(savedScroll, 10);
      } catch(e) {}
    }

    const l1Items = nav.querySelectorAll('.sc-l1-item');
    const l2Items = nav.querySelectorAll('.sc-l2-item');

    // Link Click Handler: Mobile Two-Tap (1st tap opens submenu, 2nd tap navigates)
    nav.querySelectorAll('a[href]').forEach(link => {
      if (link.target === '_blank') return;
      link.addEventListener('click', e => {
        const targetUrl = link.getAttribute('href');
        if (!targetUrl || e.ctrlKey || e.metaKey || e.shiftKey) return;

        // If on Mobile / Touch screen:
        if (isTouchDevice()) {
          // 1) Tapped a Level 1 Link that has Level 2 children
          if (link.classList.contains('sc-l1-link')) {
            const parentL1 = link.closest('.sc-l1-item');
            const hasL2 = parentL1 && parentL1.querySelectorAll('.sc-l2-item').length > 0;
            if (hasL2 && !parentL1.classList.contains('is-open')) {
              e.preventDefault();
              e.stopPropagation();
              l1Items.forEach(o => {
                if (o !== parentL1) {
                  o.classList.remove('is-open');
                  o.querySelectorAll('.sc-l2-item.is-open').forEach(s => s.classList.remove('is-open'));
                }
              });
              parentL1.classList.add('is-open');
              return; // STOP HERE on 1st tap! Do not navigate!
            }
          }

          // 2) Tapped a Level 2 Link that has Level 3 children
          if (link.classList.contains('sc-l2-link')) {
            const parentL2 = link.closest('.sc-l2-item');
            const hasL3 = parentL2 && parentL2.querySelectorAll('.sc-l3-link').length > 0;
            if (hasL3 && !parentL2.classList.contains('is-open')) {
              e.preventDefault();
              e.stopPropagation();
              parentL2.parentElement.querySelectorAll('.sc-l2-item').forEach(sib => {
                if (sib !== parentL2) sib.classList.remove('is-open');
              });
              parentL2.classList.add('is-open');
              return; // STOP HERE on 1st tap! Do not navigate!
            }
          }
        }

        // Otherwise (2nd tap on opened menu, or leaf menu with no children, or Desktop click) -> Navigate!
        e.preventDefault();
        try {
          const parentL1 = link.closest('.sc-l1-item');
          const parentL2 = link.closest('.sc-l2-item');
          sessionStorage.setItem('sc_open_l1', parentL1 ? parentL1.getAttribute('data-repo') : '');
          sessionStorage.setItem('sc_open_l2', parentL2 ? parentL2.getAttribute('data-l2') : '');
          sessionStorage.setItem('sc_nav_scroll', document.getElementById('sc-nav-scroll').scrollTop);
        } catch(err) {}

        window.location.href = targetUrl;
      });
    });

    // Desktop Hover Timers (Disabled on touch devices so submenus never auto-close or conflict)
    const OPEN_DELAY = 480;
    const CLOSE_DELAY = 420;
    let l1OpenTimer = null, l1CloseTimer = null;

    l1Items.forEach(item => {
      item.addEventListener('mouseenter', () => {
        if (isTouchDevice()) return;
        clearTimeout(l1CloseTimer); clearTimeout(l1OpenTimer);
        l1OpenTimer = setTimeout(() => {
          l1Items.forEach(o => { if (o !== item) { o.classList.remove('is-open'); o.querySelectorAll('.sc-l2-item.is-open').forEach(s => s.classList.remove('is-open')); } });
          item.classList.add('is-open');
        }, OPEN_DELAY);
      });
      item.addEventListener('mouseleave', () => {
        if (isTouchDevice()) return;
        clearTimeout(l1OpenTimer);
        l1CloseTimer = setTimeout(() => {
          item.classList.remove('is-open');
          item.querySelectorAll('.sc-l2-item.is-open').forEach(s => s.classList.remove('is-open'));
        }, CLOSE_DELAY);
      });
    });

    let l2OpenTimer = null, l2CloseTimer = null;
    l2Items.forEach(item => {
      item.addEventListener('mouseenter', () => {
        if (isTouchDevice()) return;
        clearTimeout(l2CloseTimer); clearTimeout(l2OpenTimer);
        l2OpenTimer = setTimeout(() => {
          item.parentElement.querySelectorAll('.sc-l2-item').forEach(sib => { if (sib !== item) sib.classList.remove('is-open'); });
          item.classList.add('is-open');
        }, 380);
      });
      item.addEventListener('mouseleave', () => {
        if (isTouchDevice()) return;
        clearTimeout(l2OpenTimer);
        l2CloseTimer = setTimeout(() => { item.classList.remove('is-open'); }, 350);
      });
    });

    // Universal Outside Click/Touch: Fold navigator when clicking/tapping anywhere outside #sc-left-nav (PC & Mobile)
    document.addEventListener('click', e => {
      if (!document.body.classList.contains('sc-nav-open')) return;
      if (nav.contains(e.target)) return;
      document.body.classList.remove('sc-nav-open');
      document.body.classList.add('sc-nav-folded');
      nav.querySelectorAll('.is-open').forEach(el => el.classList.remove('is-open'));
      const sw = document.getElementById('sc-search-wrap');
      const sd = document.getElementById('sc-search-dropdown');
      if (sw) sw.classList.remove('active');
      if (sd) sd.classList.remove('show');
    });

    document.getElementById('sc-fold-btn').addEventListener('click', () => {
      const folded = document.body.classList.toggle('sc-nav-folded');
      document.body.classList.toggle('sc-nav-open', !folded);
    });

    const searchWrap = document.getElementById('sc-search-wrap');
    const searchInput = document.getElementById('sc-search-input');
    const searchDropdown = document.getElementById('sc-search-dropdown');

    document.getElementById('sc-search-btn').addEventListener('click', () => {
      searchWrap.classList.toggle('active');
      if (searchWrap.classList.contains('active')) searchInput.focus();
      else searchDropdown.classList.remove('show');
    });

    searchInput.addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) { searchDropdown.classList.remove('show'); return; }
      const matches = searchIndex.filter(it => it.title.toLowerCase().includes(q) || it.path.toLowerCase().includes(q));
      searchDropdown.innerHTML = matches.length
        ? matches.map(m => '<a class="sc-search-item" href="' + m.url + '"><span class="sc-search-item-t">' + m.title + '</span><span class="sc-search-item-p">' + m.path + '</span></a>').join('')
        : '<div class="sc-search-item"><span class="sc-search-item-p">No matching results</span></div>';
      searchDropdown.classList.add('show');
    });

    document.addEventListener('click', e => {
      if (!searchWrap.contains(e.target) && e.target.id !== 'sc-search-btn') searchDropdown.classList.remove('show');
    });

    document.getElementById('sc-copy-email').addEventListener('click', () => {
      navigator.clipboard.writeText('sc@sistarcompany.com').catch(() => {});
      const toast = document.getElementById('sc-copy-toast');
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2000);
    });
  }

  if (document.body) buildNavigator(); else document.addEventListener('DOMContentLoaded', buildNavigator);
})();
/* SC_TR_LOAD */(function(){try{var p=location.pathname.replace(/\\/g,"/"),b="/common_assets/";if(location.protocol==="file:"){var i=p.toLowerCase().indexOf("/sc_web/");b=i!==-1?"file://"+p.substring(0,i+8)+"common_assets/":"./common_assets/";}var s=document.createElement("script");s.src=b+"sc_translator.js";s.defer=true;document.head.appendChild(s);}catch(e){}})();
/* SC_FAVICON_LOAD */(function(){try{if(document.querySelector("link[rel*='icon']"))return;var p=location.pathname.replace(/\\/g,"/"),b="/common_assets/";if(location.protocol==="file:"){var i=p.toLowerCase().indexOf("/sc_web/");b=i!==-1?"file://"+p.substring(0,i+8)+"common_assets/":"./common_assets/";}var l1=document.createElement("link");l1.rel="icon";l1.type="image/svg+xml";l1.href=b+"favicon.svg?v=3.0";document.head.appendChild(l1);var l2=document.createElement("link");l2.rel="alternate icon";l2.href=b+"favicon.ico?v=3.0";document.head.appendChild(l2);var l3=document.createElement("link");l3.rel="apple-touch-icon";l3.href=b+"apple-touch-icon.png?v=3.0";document.head.appendChild(l3);}catch(e){}})();
