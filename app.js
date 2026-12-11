/* Kevin Mark D'Rozario — Interactive Application & CV
   Tailored specifically for: AI Engineer (9-Figure Supplement Brand · ~$3M/mo Meta Spend) */

(function () {
  "use strict";

  /* ---------- 1. THEME TOGGLE (Day / Night matching useaiblocks.com/d2c/founders) ---------- */
  const html = document.documentElement;
  const modeBtn = document.getElementById("mode");
  const savedTheme = (() => { try { return localStorage.getItem("km-theme"); } catch { return null; } })();
  if (savedTheme === "night" || savedTheme === "day") html.setAttribute("data-theme", savedTheme);

  modeBtn?.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "night" ? "day" : "night";
    html.setAttribute("data-theme", next);
    try { localStorage.setItem("km-theme", next); } catch {}
  });

  /* ---------- 2. SCROLL PROGRESS & ACTIVE NAV ---------- */
  const prog = document.getElementById("scroll-progress");
  const navLinks = Array.from(document.querySelectorAll(".nav a"));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = Math.min(100, Math.max(0, (window.scrollY / h) * 100)) + "%";
    const y = window.scrollY + 140;
    let activeId = "";
    for (const s of sections) {
      if (s.offsetTop <= y) activeId = "#" + s.id;
    }
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === activeId));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 3. COPY EMAIL & PRINT PDF ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }
  async function copyEmail() {
    const email = "kevinmark7498@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast("Copied: " + email);
    } catch {
      showToast("Email: " + email);
    }
  }
  document.getElementById("copy-email-hero")?.addEventListener("click", copyEmail);
  document.getElementById("copy-email-foot")?.addEventListener("click", copyEmail);
  document.getElementById("print-btn")?.addEventListener("click", () => window.print());

  /* ---------- 4. SECTION 1: ROLE-FIT INTERACTIVE MATRIX (Mapped 1-to-1 to Job Post) ---------- */
  const FIT_ITEMS = [
    {
      id: "creative-tools",
      tab: "Video, Scripts, Overlays & Variations",
      quote: "“Build the tools that power our ads: video generation, scripts, overlays, creative variations and workflow automations, side by side with our strategists and editors.”",
      bullets: [
        "<b>Built end-to-end ad creation systems:</b> Shipped Creative Studio & Creative Desk inside <i>AI Blocks D2C Town</i> plus a standalone <i>Creative Engine</i> that turns real customer reviews and winning account history into ready-to-shoot video scripts, hook/overlay variations, static concepts, and 6-stage AI video prototypes.",
        "<b>Designed for strategists &amp; editors, not engineers:</b> Generates 18 data-backed test concepts at a time, exports structured designer/editor briefs to Google Docs in 1 click, and learns directly from editor feedback (typed or voice corrections turn into persistent brand rules).",
        "<b>Built-in supplement claim safety:</b> Every script, headline, and overlay passes through a shared Brand Brain checker so unverified claims or Meta health-policy triggers never reach an ad account."
      ],
      metrics: [
        { label: "Creative Outputs Automated", value: "Hooks · Scripts · Overlays · Video · Statics" },
        { label: "Feedback Loop", value: "Editor Notes → Permanent Rules" },
        { label: "Live Proof", value: "D2C Town + Creative Engine" }
      ]
    },
    {
      id: "meta-testing",
      tab: "Meta Ads Research & Testing",
      quote: "“You understand how ads are researched, made and tested on Meta — bonus if you've used Meta Ad Library and AI video tools.”",
      bullets: [
        "<b>Lived inside Meta Ads Manager for 4+ years:</b> Managed 1,000+ campaigns and ₹3 Cr+ in Meta spend, scaling D2C brands 700% to 1,400%, lifting ROAS 4x → 6x, and cutting CPA by 60%+.",
        "<b>Unbiased video &amp; Ad Library intelligence:</b> Built an automated creative library &amp; blind multimodal video analyzer that breaks every video into timestamped beats (3s hook, problem, reveal, social proof, offer, CTA), maps competitor/account offers, and quantifies which creative traits actually lift profit.",
        "<b>Kill losers early, scale winners faster:</b> Built Early Signals (identifying Day 3–7 predictors of Day 14–28 ROAS/POAS) and a pre-spend Creative Vector Simulator to score new concepts before spending $1."
      ],
      metrics: [
        { label: "Hands-On Meta Track Record", value: "1,000+ Campaigns · $5M+ Sales" },
        { label: "Early Decision Window", value: "Day 3–7 Winner / Burner Flags" },
        { label: "Bonus Match", value: "Meta Ad Library + AI Video Tools ✓" }
      ]
    },
    {
      id: "shopify-ecom",
      tab: "Shopify & E-Com Economics",
      quote: "“You know Shopify and e-com basics — and ship things that move the numbers.”",
      bullets: [
        "<b>Operated real D2C stores &amp; P&amp;Ls:</b> Consulted 10+ Shopify and WooCommerce brands (lifting site CVR +50%, AOV +62%, and repeat buyer rate from 10% → 30%) and ran my own physical D2C product brand (Peach Bucket) end-to-end at 15% net margin.",
        "<b>True contribution profit over vanity ROAS:</b> Built Profit CAPI and unit-economics models accounting for COGS, shipping, returns, payment fees, and 30/60/90-day repeat cohorts — essential for a 9-figure supplement brand running subscription/refill economics.",
        "<b>Full-funnel fluency:</b> Hands-on with Shopify, Klaviyo, Triple Whale, Thoughtmetrics, Metabase, GA4, Meta Pixel/CAPI, landing page CRO, and inventory-aware ad pacing (pausing ads automatically when hero SKUs run low)."
      ],
      metrics: [
        { label: "Retention & Margin Lift", value: "10% → 30% Repeat · +10% Margin" },
        { label: "Store & AOV Impact", value: "+50% CVR · +62% AOV" },
        { label: "E-Com Stack", value: "Shopify · Klaviyo · Meta CAPI · GA4" }
      ]
    },
    {
      id: "ai-apps-agents",
      tab: "AI Apps, Agents & Automations",
      quote: "“Real experience building AI apps, agents or automations — strong with code, APIs, LLMs and integrations (Claude or similar).”",
      bullets: [
        "<b>Shipped real production AI systems, not toy prompts:</b> Built <i>AI Blocks D2C Town</i> (web/cloud BYOC + desktop + mobile PWA), <i>AI Blocks</i> (~5,500 workflows + live public MCP server), <i>Creative Engine</i>, <i>Moonshot OS</i>, and a 30-person enterprise AI agent at Accenture for EMEA &amp; Americas leadership.",
        "<b>Deep API &amp; multi-LLM mastery:</b> Daily builder with Claude, Gemini, OpenAI, and DeepSeek alongside Meta Marketing API, Meta CAPI, Shopify, Klaviyo, Google Ads, GA4, Google Docs, Slack, and WhatsApp webhooks.",
        "<b>Smart token economics:</b> Automated data syncs and financial math run in clean code at $0 LLM cost — reserving AI models strictly for creative synthesis, video understanding, scripting, and strategic diagnosis."
      ],
      metrics: [
        { label: "Production Surfaces", value: "Cloud Web · Desktop · PWA · MCP" },
        { label: "LLM & API Stack", value: "Claude · Gemini · Meta · Shopify" },
        { label: "Enterprise Proof", value: "Accenture 30-Person AI Agent" }
      ]
    },
    {
      id: "ship-fast-roi",
      tab: "Ownership, Speed & Guardrails",
      quote: "“Fully remote, open worldwide. If you join, work hard and ship things that move the numbers, you WILL be rewarded.”",
      bullets: [
        "<b>Built to move numbers, not admire code:</b> Left Accenture consulting specifically to go all-in on high-velocity Agentic AI for performance marketing. I think in CPA, thumbstop rate, hold rate, contribution margin, and payback window.",
        "<b>Safe at $3M/mo scale:</b> At $100K/day ad spend, one hallucinated number or rogue budget edit is expensive. Every system I ship enforces hard code guardrails, human 1-tap approval gates (Slack/WhatsApp), walk-forward backtests, and reversible audit trails.",
        "<b>Proven solo &amp; team velocity:</b> Equally comfortable sitting next to a creative strategist to ship an internal script/overlay tool in 48 hours or architecting a shared multi-brand platform with engineers."
      ],
      metrics: [
        { label: "Quantitative Rigor", value: "XAT 99.997%ile · CFA L2 · XLRI MBA" },
        { label: "Safety at $100K/day", value: "Code Math + 1-Tap Approvals" },
        { label: "Availability", value: "Immediate · Fully Remote" }
      ]
    }
  ];

  const fitTabsEl = document.getElementById("fit-tabs");
  const fitPanelEl = document.getElementById("fit-panel");
  let activeFit = 0;

  function renderFit() {
    if (!fitTabsEl || !fitPanelEl) return;
    fitTabsEl.innerHTML = FIT_ITEMS.map((item, i) => `
      <button class="quest" role="tab" aria-selected="${i === activeFit}" data-idx="${i}">${item.tab}</button>
    `).join("");

    const cur = FIT_ITEMS[activeFit];
    fitPanelEl.innerHTML = `
      <div>
        <p class="fit-quote">${cur.quote}</p>
        <ul class="fit-bullets">
          ${cur.bullets.map(b => `<li>${b}</li>`).join("")}
        </ul>
      </div>
      <div class="fit-side">
        <h4>Verified Proof Points</h4>
        ${cur.metrics.map(m => `
          <div class="fit-metric-box">
            <small>${m.label}</small>
            <strong>${m.value}</strong>
          </div>
        `).join("")}
      </div>
      <span class="dlg-arrow" aria-hidden="true">▼</span>
    `;

    fitTabsEl.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFit = Number(btn.dataset.idx);
        renderFit();
      });
    });
  }
  renderFit();

  /* ---------- 5. SECTION 2: REAL D2C & CLIENT CASE STUDIES ---------- */
  const CASES = [
    {
      cats: ["d2c", "efficiency"],
      title: "Gehna — Fine Gold Jewellery (D2C)",
      stat: "1,400% Growth",
      sub: "2021–2024 (Meta Ads) · 2026 (Live Production AI Client)",
      points: [
        "<b>Scaled monthly revenue from ₹5L to ₹70L–₹80L/mo</b> (467% annualized growth) running end-to-end Facebook &amp; Instagram performance marketing.",
        "<b>Lifted AOV +62% (₹12,000 → ₹19,450)</b> by systematically testing which creative hooks, angles, and bundle offers high-intent buyers responded to.",
        "<b>Expanded monthly orders 13x (42 → 551/mo; 8,000+ orders)</b> — and later deployed AI Blocks D2C Town &amp; Moonshot OS live on the brand."
      ],
      tags: ["Meta Ads Scale", "Creative & Offer Testing", "Live AI Client"]
    },
    {
      cats: ["d2c", "efficiency"],
      title: "Oceedee — Women's Apparel (D2C)",
      stat: "700% Growth",
      sub: "2020–2023 · Meta Acquisition + Repeat Retention",
      points: [
        "<b>Scaled monthly revenue from ₹5L to ₹35L/mo</b> (233% annualized growth) via full-funnel Meta creative and campaign restructuring.",
        "<b>Tripled returning customer rate (10% → 30%)</b>, directly lifting net profit margins by <b>+10%</b>.",
        "<b>Paired paid acquisition with Klaviyo retention &amp; storefront CRO</b> so first-time buyers converted into high-LTV repeat customers."
      ],
      tags: ["D2C Apparel", "3x Repeat Rate", "+10% Margin"]
    },
    {
      cats: ["efficiency", "d2c"],
      title: "10+ E-Commerce Brands — Efficiency & CRO",
      stat: "4x → 6x ROAS",
      sub: "Brandslane & Xperuse · $5M+ Sales · 1,000+ Campaigns",
      points: [
        "<b>Doubled online sales for 10+ e-commerce brands in &lt;6 months</b> while managing ₹3 Cr+ in Meta spend and reaching 600M+ unique accounts.",
        "<b>Cut CPLPV by 76% (₹17 → ₹4), Cost per ATC by 40% (₹295 → ₹183), and CPC/CPA by 60%+</b> through relentless creative iteration and funnel cleanup.",
        "<b>Lifted D2C website conversion rate by +50%</b>, drove 12M+ site visits, 30,000+ orders, and 320K+ offline store visits."
      ],
      tags: ["Shopify & Woo CRO", "-60% CPA", "+50% Site CVR"]
    },
    {
      cats: ["efficiency"],
      title: "Save My Exams — UK EdTech (15M+ MAU)",
      stat: "15M+ Monthly Users",
      sub: "2021 · High-Traffic Subscription Account Architecture",
      points: [
        "<b>Designed and structured the Meta Ads account for scale</b> across a massive UK subscription audience exceeding 15 million monthly active users.",
        "<b>Built clean campaign taxonomy, pixel/tracking hygiene, and testing lanes</b> so paid creative tests could scale cleanly without audience overlap."
      ],
      tags: ["Subscription Scale", "UK Market", "Account Architecture"]
    },
    {
      cats: ["efficiency"],
      title: "SendMails — B2B SaaS Growth",
      stat: "+233% in 4 Mos",
      sub: "2024 · Rapid Direct-Response Acquisition",
      points: [
        "<b>Grew monthly revenue from ₹3L to ₹7L/mo in 4 months</b> (707% annualized growth rate) through tightly targeted Meta creative &amp; offer campaigns."
      ],
      tags: ["Direct Response", "Rapid Iteration", "Paid Social"]
    },
    {
      cats: ["d2c"],
      title: "Peach Bucket — Own Physical D2C Brand",
      stat: "15% Net Margin",
      sub: "2022 · Founder & Operator End-to-End",
      points: [
        "<b>Validated and scaled a physical childproofing product from zero</b> using content marketing and lean Meta ad experiments across 100+ profitable orders.",
        "<b>Owned every link in the chain:</b> raw material sourcing, landing pages, Meta ads, fulfillment, cash flow, and customer support."
      ],
      tags: ["Founder P&L", "Physical D2C", "End-to-End Ops"]
    },
    {
      cats: ["ai"],
      title: "Accenture — Enterprise Data Products AI Agent",
      stat: "30-Person AI Team",
      sub: "May–Oct 2026 · Technology Consulting Analyst",
      points: [
        "<b>Shipped a production AI agent</b> delivering automated market &amp; commercial insights to Accenture leadership across <b>EMEA and Americas</b>.",
        "<b>Owned stakeholder requirements and authored the complete end-to-end system design document</b> bridging business leaders and engineering."
      ],
      tags: ["Production AI Agent", "System Design", "EMEA & Americas"]
    },
    {
      cats: ["ai", "efficiency"],
      title: "Ola Electric — Roadster Launch GTM & Creators",
      stat: "₹1–2 Cr · 60+ Creators",
      sub: "Summer Internship (Grade: A) · Data-Driven Creator Spend",
      points: [
        "<b>Allocated ₹1–2 Cr across 60+ video creators</b> using a quantitative CPV and engagement scoring model to maximize efficient reach.",
        "<b>Rolled out a 100-city launch tiering model</b> and centralized compliance tracking across <b>1,175+ retail stores</b>."
      ],
      tags: ["Creator Spend Model", "Video & CPV Analytics", "1,175+ Stores"]
    }
  ];

  const casesGridEl = document.getElementById("cases-grid");
  const caseFilterBtns = Array.from(document.querySelectorAll("#case-filters button"));
  let activeCaseFilter = "all";

  function renderCases() {
    if (!casesGridEl) return;
    const list = activeCaseFilter === "all" ? CASES : CASES.filter(c => c.cats.includes(activeCaseFilter));
    casesGridEl.innerHTML = list.map(c => `
      <article class="frame-lite case-card">
        <div class="case-top">
          <div>
            <h3>${c.title}</h3>
            <p class="case-sub">${c.sub}</p>
          </div>
          <span class="case-stat">${c.stat}</span>
        </div>
        <ul>${c.points.map(p => `<li>${p}</li>`).join("")}</ul>
        <div class="case-tags">${c.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      </article>
    `).join("");
  }
  caseFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      activeCaseFilter = btn.dataset.filter;
      caseFilterBtns.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      renderCases();
    });
  });
  renderCases();

  /* ---------- 6. SECTION 3: INSIDE THE APP WORKBENCH (Real Screenshots) ---------- */
  const SCREENS = [
    {
      id: "creative-video",
      cat: "creative",
      catLabel: "Creative Strategist & Editor",
      title: "Video Scripts & 6-Stage AI Video Pipeline",
      url: "D2C Town · Creative Desk → Video Studio",
      img: "assets/shots/creative-video.webp",
      pain: "Editors waste hours guessing which hooks to cut next, while raw AI video prompts drift off-brand or violate Meta ad claims.",
      outcomes: [
        "<b>Decomposes winning historical videos</b> into exact timestamped beats (3s hook, problem, reveal, social proof, offer, CTA) without hindsight bias.",
        "<b>Turns winning patterns into fresh scripts, text overlays, and 6-stage video prototypes</b> with custom creator/avatar references.",
        "<b>Exports designer- &amp; editor-ready briefs to Google Docs in 1 click</b>, keeping strategists and editors moving fast in sync."
      ],
      tech: "Powered by multimodal video analysis, Brand Brain claim verification, and configurable Claude/Gemini generation."
    },
    {
      id: "creative-static",
      cat: "creative",
      catLabel: "Creative Strategist & Editor",
      title: "Static Ads Studio & Rapid Variations",
      url: "D2C Town · Creative Desk → Static Studio",
      img: "assets/shots/creative-static.webp",
      pain: "Producing dozens of scroll-stopping static variations, headline tests, and offer callouts every week bottlenecks design teams.",
      outcomes: [
        "<b>Generates 18 diverse, data-backed creative test concepts</b> mapped to funnel stage, angle, and landing page routing.",
        "<b>Renders on-brand static ad variations</b> using your brand's real fonts, colors, products, and proven high-converting layouts.",
        "<b>Drops finished creatives straight into Launch Studio</b> with all strategy context and destination URLs pre-loaded."
      ],
      tech: "Backed by element-level ROAS lift regressions, copy deduplication, and Brand Brain visual rules."
    },
    {
      id: "brandbrain",
      cat: "creative",
      catLabel: "Creative Strategist & Editor",
      title: "Shared Brand Brain & Claim Guardrails",
      url: "D2C Town · Brand Brain",
      img: "assets/shots/brandbrain.webp",
      pain: "In supplements and D2C, one unapproved medical claim, wrong discount, or off-tone script can get an ad account restricted.",
      outcomes: [
        "<b>Centralizes verified product facts, approved claims, banned phrases, offers, and brand voice</b> in one living source of truth.",
        "<b>Automatically fact-checks every AI-written ad script, overlay, landing page, and email</b> before a strategist even reviews it.",
        "<b>Flags cross-channel contradictions</b> whenever an ad promises an offer that the landing page doesn't match."
      ],
      tech: "Grounded fact-checker + Coherence Loop cross-referencing ads, landing pages, and retention drafts."
    },
    {
      id: "simulator",
      cat: "buyer",
      catLabel: "Media Buyer",
      title: "Pre-Spend Creative Simulator",
      url: "D2C Town · Growth Lab → Creative Simulator",
      img: "assets/shots/simulator.webp",
      pain: "At $3M/mo spend, launching blind creative tests burns tens of thousands of dollars before you discover a concept looks just like past losers.",
      outcomes: [
        "<b>Maps new ad uploads against your account's historical winners and burners</b> before spending $1 on Meta.",
        "<b>Predicts expected hold-up vs. fast fatigue</b> by pairing creative traits (hook, pacing, script, copy) with real past scaling curves.",
        "<b>Validated with honest 30-day walk-forward backtests</b> so buyers see real predictive accuracy, not black-box guesses."
      ],
      tech: "Dual-space semantic + performance projection with deterministic walk-forward backtesting."
    },
    {
      id: "oracle",
      cat: "buyer",
      catLabel: "Media Buyer",
      title: "Oracle Early Signals (Day 3–7 Kill/Scale)",
      url: "D2C Town · Oracle → Early Signals",
      img: "assets/shots/oracle.webp",
      pain: "Waiting 14–28 days to know if a new ad will hold profitable ROAS wastes budget on bleeders and delays scaling breakout winners.",
      outcomes: [
        "<b>Learns which first 3-, 5-, or 7-day numbers</b> (thumbstop, watch depth, CTR, ATC cost) actually predict later profit in your specific account.",
        "<b>Surfaces clear green-light vs. red-flag calls on brand-new ads</b> so media buyers cut waste early and feed winners sooner.",
        "<b>Separates true statistical signal from noisy 1-day fluctuations</b> using cross-validated scoring."
      ],
      tech: "Pure statistical modeling (5-fold cross-validation, weighted regressions, quartile thresholds) — zero LLM guesswork."
    },
    {
      id: "budget",
      cat: "buyer",
      catLabel: "Media Buyer",
      title: "Budget Response & Scaling Curves",
      url: "D2C Town · Meta Ads → Budget Curves",
      img: "assets/shots/budget.webp",
      pain: "Pushing budget 30% higher on a campaign past its saturation point destroys blended efficiency across the whole account.",
      outcomes: [
        "<b>Shows exact diminishing-returns curves per campaign</b> so buyers know where the next $10K/day prints profit vs. hits a wall.",
        "<b>Pairs spend elasticity with Meta Value Rules &amp; weekly ranked moves</b> so budget shifts happen systematically, not emotionally.",
        "<b>Protects account stability</b> with automatic guardrails that block scale-ups whenever tracking or margin degrades."
      ],
      tech: "Deterministic elasticity curves computed directly on store-reconciled warehouse data."
    },
    {
      id: "ads",
      cat: "buyer",
      catLabel: "Media Buyer",
      title: "Meta Ads Manager & Profit-by-Ad (POAS)",
      url: "D2C Town · Meta Ads → Profit by Ad",
      img: "assets/shots/ads.webp",
      pain: "Meta's native dashboard optimizes for attributed revenue — hiding which ads push low-margin promos or high-refund bundles.",
      outcomes: [
        "<b>Ranks every active ad by real gross profit after COGS, shipping, and returns (POAS)</b> instead of inflated platform ROAS.",
        "<b>Combines live intraday pacing with weekly kill/scale action lists</b> and full decision replay.",
        "<b>Syncs Meta &amp; Shopify data directly via code at $0 LLM token cost</b> every two hours."
      ],
      tech: "Direct Meta Graph API &amp; zero-LLM remote MCP connectors into one reconciled DuckDB warehouse."
    },
    {
      id: "capi",
      cat: "buyer",
      catLabel: "Media Buyer",
      title: "Profit CAPI — Train Meta on Real Margin",
      url: "D2C Town · Meta Ops → Profit CAPI",
      img: "assets/shots/capi.webp",
      pain: "Standard Meta pixels optimize for top-line order value, pushing spend toward heavy-discount buyers instead of profitable customers.",
      outcomes: [
        "<b>Streams real confirmed order gross profit (<code>AIB_GrossProfit</code>) straight to Meta Conversions API</b> via a dedicated Cloudflare Edge Worker.",
        "<b>Separates new-customer profit (<code>AIB_GrossProfit_NewCustomer</code>)</b> so Meta learns which prospects generate real first-order margin.",
        "<b>Never touches the store's native <code>Purchase</code> pixel</b> — zero risk to existing campaigns."
      ],
      tech: "Cloudflare Worker + Shopify order-paid webhooks with fixed deduplication IDs and automated parity tests."
    },
    {
      id: "launch",
      cat: "buyer",
      catLabel: "Media Buyer",
      title: "Guarded Launch Studio",
      url: "D2C Town · Meta Ads → Launch Studio",
      img: "assets/shots/launch.webp",
      pain: "Launching 20–50 creative variations a week manually in Ads Manager causes naming mistakes, broken UTMs, and wrong destination links.",
      outcomes: [
        "<b>Pre-loads finished creatives, copy, UTMs, and landing page routing</b> straight from Creative Studio into clean launch tickets.",
        "<b>Enforces consistent naming conventions, budgets, and safety checks</b> before anything touches Ads Manager.",
        "<b>Waits in a human approval queue</b> — nothing ever goes live without an explicit sign-off."
      ],
      tech: "Structured launch defaults, pre-flight compliance gates, and reversible audit ledger."
    },
    {
      id: "profit",
      cat: "founder",
      catLabel: "Founder & Unit Economics",
      title: "Founder True Profit, MER & Cash",
      url: "D2C Town · Founder → Profit & Cash",
      img: "assets/shots/profit.webp",
      pain: "Sales live in Shopify, spend in Meta/Google, and COGS in spreadsheets — leaving leadership unsure whether yesterday actually made money.",
      outcomes: [
        "<b>Answers one question every morning at 9am:</b> how much real money the business kept from every $100 in sales after COGS, ads, shipping, and fees.",
        "<b>Tracks 30/60/90-day repeat buyer cohorts and SKU-level stockout risk</b> so ad spend never pushes out-of-stock products.",
        "<b>Reconciles all channels to real store orders</b> — numbers match across every screen."
      ],
      tech: "Deterministic Python/DuckDB ledger with automated daily settlement and cross-screen consistency checks."
    },
    {
      id: "lp-builder",
      cat: "founder",
      catLabel: "Founder & Unit Economics",
      title: "Landing Pages, CRO & Speed Diagnostics",
      url: "D2C Town · Landing Pages & CRO",
      img: "assets/shots/lp-builder.webp",
      pain: "Great ads fail when traffic lands on slow pages or product pages that don't continue the hook and offer promised in the video.",
      outcomes: [
        "<b>Builds brand-matched advertorials and Shopify landing pages</b> aligned directly to winning ad angles.",
        "<b>Runs automated CRO &amp; speed audits</b> to plug conversion leaks — the exact discipline that lifted client website CVR by +50%.",
        "<b>Pairs landing pages with Open-SEO &amp; AI Answer-Engine (AEO/GEO) tracking</b> to capture organic demand created by paid Meta spend."
      ],
      tech: "Brand-grounded HTML/Shopify generator, CRO auditor, and AI search query board."
    },
    {
      id: "approvals",
      cat: "ops",
      catLabel: "Always-On Ops & Cloud",
      title: "1-Tap Approvals (Console, Slack & WhatsApp)",
      url: "D2C Town · Board → Approvals",
      img: "assets/shots/approvals.webp",
      pain: "Teams either don't trust autonomous AI agents with live ad spend, or drown in noisy alerts across five tools.",
      outcomes: [
        "<b>Turns noisy overnight findings into one calm, priority-ranked morning list</b> sorted by dollars at stake.",
        "<b>Lets operators approve or reject changes in 1 tap</b> directly from Slack, WhatsApp, or the console.",
        "<b>Records an immutable audit trail with instant undo</b> for every approved action."
      ],
      tech: "Cryptographically verified Slack &amp; WhatsApp webhooks, hard safety gates, and hash-chained logs."
    },
    {
      id: "agent-os",
      cat: "ops",
      catLabel: "Always-On Ops & Cloud",
      title: "Always-On Multi-Agent Control Center",
      url: "D2C Town · Control Center & Agent Board",
      img: "assets/shots/agent-os.webp",
      pain: "AI workflows break silently when API tokens expire, data syncs lag, or model providers hit rate limits.",
      outcomes: [
        "<b>Monitors all connected tools, encrypted OAuth vaults, scheduled rounds, and specialist agents</b> from one zero-CLI screen.",
        "<b>Deploys locally, as a native desktop app, or in your own Cloudflare account</b> (~$5–$7/mo) with private encrypted storage.",
        "<b>Routes tasks to the right LLM</b> (Claude, Gemini, OpenAI, DeepSeek) while keeping data syncs at $0 LLM cost."
      ],
      tech: "Zero-CLI control plane, encrypted R2 OAuth vault, multi-model routing, and automated eval release gates."
    },
    {
      id: "town",
      cat: "ops",
      catLabel: "Always-On Ops & Cloud",
      title: "The Town — One View of the Entire Brand",
      url: "D2C Town · Home",
      img: "assets/shots/town.webp",
      pain: "Creative, media buying, landing pages, retention, and inventory operate in silos — causing silent leaks between teams.",
      outcomes: [
        "<b>Connects every function of a D2C brand into one shared workspace</b> so strategists, editors, buyers, and founders see the same truth.",
        "<b>Specialists pass context automatically:</b> stockouts alert media buyers; winning hooks feed scriptwriters; ad promises check landing pages.",
        "<b>Runs turnkey with a 1-command synthetic demo</b> or connects live in minutes."
      ],
      tech: "Unified local-first &amp; Cloudflare BYOC web/desktop/PWA console — live showcase at useaiblocks.com/d2c/founders."
    }
  ];

  const APP_CATS = [
    { id: "all", label: "All Screens (14)" },
    { id: "creative", label: "Creative & Video (3)" },
    { id: "buyer", label: "Media Buyer & Meta (6)" },
    { id: "founder", label: "Founder & CRO (2)" },
    { id: "ops", label: "Ops, Approvals & Cloud (3)" }
  ];

  const appCatsEl = document.getElementById("app-cats");
  const scrImg = document.getElementById("scr-img");
  const scrUrl = document.getElementById("scr-url");
  const scrProg = document.getElementById("scr-prog");
  const scrCard = document.getElementById("scr-card");
  const scrStrip = document.getElementById("scr-strip");

  let activeCat = "all";
  let visibleScreens = SCREENS.slice();
  let scrIdx = 0;

  function renderAppWorkbench() {
    visibleScreens = activeCat === "all" ? SCREENS : SCREENS.filter(s => s.cat === activeCat);
    if (scrIdx >= visibleScreens.length) scrIdx = 0;
    const s = visibleScreens[scrIdx];

    if (appCatsEl) {
      appCatsEl.innerHTML = APP_CATS.map(c => `
        <button class="pill-btn" role="tab" aria-pressed="${c.id === activeCat}" data-cat="${c.id}">${c.label}</button>
      `).join("");
      appCatsEl.querySelectorAll("button").forEach(b => {
        b.addEventListener("click", () => {
          activeCat = b.dataset.cat;
          scrIdx = 0;
          renderAppWorkbench();
        });
      });
    }

    if (scrImg) {
      scrImg.style.opacity = "0.35";
      scrImg.src = s.img;
      scrImg.alt = s.title + " — AI Blocks D2C Town";
      scrImg.onload = () => { scrImg.style.opacity = "1"; };
      setTimeout(() => { scrImg.style.opacity = "1"; }, 180);
    }
    if (scrUrl) scrUrl.textContent = `${s.url}  (${scrIdx + 1} / ${visibleScreens.length})`;
    if (scrProg) scrProg.style.width = (((scrIdx + 1) / visibleScreens.length) * 100) + "%";

    if (scrCard) {
      scrCard.innerHTML = `
        <span class="tag tag-go">For: ${s.catLabel}</span>
        <h3>${s.title}</h3>
        <p class="scr-pain"><b>Bottleneck removed:</b> ${s.pain}</p>
        <ul class="scr-outcomes">${s.outcomes.map(o => `<li>${o}</li>`).join("")}</ul>
        <p class="scr-tech"><b>How it works:</b> ${s.tech}</p>
        <span class="dlg-arrow" aria-hidden="true">▼</span>
      `;
    }

    if (scrStrip) {
      scrStrip.innerHTML = visibleScreens.map((item, i) => `
        <button type="button" class="scr-pill ${i === scrIdx ? "on" : ""}" data-i="${i}">${item.title.split("—")[0].split("(")[0].trim()}</button>
      `).join("");
      scrStrip.querySelectorAll("button").forEach(b => {
        b.addEventListener("click", () => {
          scrIdx = Number(b.dataset.i);
          renderAppWorkbench();
        });
      });
    }
  }

  document.getElementById("scr-prev")?.addEventListener("click", () => {
    scrIdx = (scrIdx - 1 + visibleScreens.length) % visibleScreens.length;
    renderAppWorkbench();
  });
  document.getElementById("scr-next")?.addEventListener("click", () => {
    scrIdx = (scrIdx + 1) % visibleScreens.length;
    renderAppWorkbench();
  });
  renderAppWorkbench();

  /* ---------- 7. SECTION 4: WHO IT HELPS (Party Switcher) ---------- */
  const ROLES = [
    {
      name: "Creative Strategist & Editor",
      sub: "Hooks, scripts, overlays & variations",
      headline: "Turn winning ad DNA into ready-to-shoot variations in minutes, not days.",
      summary: "Built specifically to sit side-by-side with strategists and video editors — eliminating blank-page research, manual Ad Library tearing, and endless revision loops.",
      outcomes: [
        { title: "Know WHY winners won", text: "Every video is broken into timestamped beats (hook, problem, reveal, proof, offer, CTA) so editors replicate winning structures instead of guessing." },
        { title: "18 ready-to-test ideas on tap", text: "Pull fresh angles grounded in real buyer reviews, account lift data, and landing page routing — exported to Google Docs in 1 click." },
        { title: "Rapid script, overlay & video variations", text: "Spin new 3-second hook variants, on-screen text overlays, static layouts, and 6-stage AI video prototypes without losing brand voice." },
        { title: "Editor feedback becomes permanent memory", text: "When a strategist or editor corrects a line or visual detail, the system saves that lesson as a brand rule so future outputs stay sharp." }
      ]
    },
    {
      name: "Meta Media Buyer",
      sub: "Testing, scaling & real POAS",
      headline: "Cut bleeders on Day 3–7, test creatives pre-spend, and scale on real profit.",
      summary: "Designed by someone who has personally run 1,000+ Meta campaigns — removing spreadsheet reconciliation and noisy attribution guesswork.",
      outcomes: [
        { title: "Pre-spend creative filtering", text: "Score uploaded videos and concepts against historical account winners/burners before putting $1 of spend behind them." },
        { title: "Early Signals on fresh ads", text: "Spot statistical Day 3–7 predictors of Day 14–28 profit so you kill fatigued concepts fast and feed winners early." },
        { title: "Train Meta on profit, not vanity ROAS", text: "Profit CAPI sends real confirmed order gross profit back to Meta while leaving the store's native Purchase event untouched." },
        { title: "Clean launches & 1-tap moves", text: "Budget response curves, kill/scale queues, Value Rules, and Launch Studio keep high-velocity testing error-free." }
      ]
    },
    {
      name: "Founder & Head of Growth",
      sub: "True margin, LTV & calm mornings",
      headline: "Know by 9am whether yesterday made real net profit — and where leaks hide.",
      summary: "One calm, reconciled picture of the entire business so leadership makes high-leverage calls in two minutes instead of chasing five conflicting dashboards.",
      outcomes: [
        { title: "Real contribution profit daily", text: "Store revenue minus Meta/Google spend, COGS, shipping, payment fees, and refunds — zero inflated platform claims." },
        { title: "Catch silent margin leaks early", text: "Automatically flags ads running on low-stock SKUs, landing pages contradicting ad offers, or rising refund cohorts." },
        { title: "Supplement-safe compliance gates", text: "Brand Brain checks every claim before launch so aggressive ad variations never put a 9-figure ad account at risk." },
        { title: "Own your data & infrastructure", text: "Runs locally or inside your own Cloudflare account with encrypted token vaults — zero vendor lock-in." }
      ]
    },
    {
      name: "Engineering & Ops Team",
      sub: "Reliability, cost control & speed",
      headline: "Production-grade AI engineering: deterministic math, evals, and tiny token bills.",
      summary: "Built to hold up under real production load — combining clean software engineering with practical LLM orchestration.",
      outcomes: [
        { title: "Zero-LLM data plumbing", text: "Direct Python MCP & API connectors pull Meta, Shopify, Klaviyo, and GA4 data at $0 LLM token cost." },
        { title: "No math inside the LLM", text: "Every KPI, cohort, elasticity curve, and backtest is computed deterministically in code — zero hallucinated numbers." },
        { title: "Built-in evals & failover", text: "Walk-forward backtests, multi-model pass^k consistency checks, bias audits, and automatic cross-provider failover." },
        { title: "Reversible guarded writes", text: "Hard PreToolUse safety locks, draft-only messaging, human approval queues, and hash-chained audit undo trails." }
      ]
    }
  ];

  const partyListEl = document.getElementById("party-list");
  const partyCardEl = document.getElementById("party-card");
  let activeRole = 0;

  function renderParty() {
    if (!partyListEl || !partyCardEl) return;
    partyListEl.innerHTML = ROLES.map((r, i) => `
      <button class="pm" role="tab" aria-selected="${i === activeRole}" data-r="${i}">
        <b>${r.name}</b>
        <span>${r.sub}</span>
      </button>
    `).join("");

    const r = ROLES[activeRole];
    partyCardEl.innerHTML = `
      <div>
        <h3>${r.headline}</h3>
        <p class="party-role">${r.name} · ${r.sub}</p>
      </div>
      <p style="margin:0;color:var(--ink2);font-size:16px;">${r.summary}</p>
      <div class="party-outcomes">
        ${r.outcomes.map(o => `
          <div class="po-box">
            <b>${o.title}</b>
            <p>${o.text}</p>
          </div>
        `).join("")}
      </div>
    `;

    partyListEl.querySelectorAll("button").forEach(b => {
      b.addEventListener("click", () => {
        activeRole = Number(b.dataset.r);
        renderParty();
      });
    });
  }
  renderParty();

  /* ---------- 8. SECTION 6: $3M/MO SUPPLEMENT SCENARIOS + 24-HOUR CLOCK ---------- */
  const SCENARIOS = [
    {
      tab: "Fatigued Hero Video at $100K/day",
      title: "Replacing a fatiguing $30K/day supplement video before CPA spikes",
      impact: "Saves $15K–$40K/week in wasted decay spend while keeping winning angles scaling.",
      steps: [
        { num: "01 · Detect", title: "Early Decay Spotted", text: "Intraday watcher + frequency/thumbstop slope catches fatigue 48–72h before blended CPA blows past target." },
        { num: "02 · Deconstruct", title: "Winning Beats Extracted", text: "Multimodal analyzer pulls the hero video's exact timestamped hook, problem framing, overlay text, and proof beat." },
        { num: "03 · Generate", title: "10 Hook & Overlay Variants", text: "Creative Studio generates 10 fresh 3-second hooks, script variations, and editor briefs checked against supplement compliance rules." },
        { num: "04 · Approve & Launch", title: "1-Tap Handoff", text: "Strategist reviews the Google Doc brief, drops finished edits into Launch Studio, and buyer approves launch in 1 tap." }
      ]
    },
    {
      tab: "Weekly Script & Video Sprint",
      title: "Powering strategists & editors to ship 3x more winning creative tests/week",
      impact: "Cuts research-to-brief turnaround from 2 days to 15 minutes with higher creative hit rates.",
      steps: [
        { num: "01 · Mine Proof", title: "Reviews + Ad Library", text: "Ingests verified customer reviews (exact buyer phrasing) alongside Meta Ad Library & account-wide creative lift data." },
        { num: "02 · Ideate", title: "18 Ranked Concepts", text: "Generates 18 distinct concepts across formats (UGC, founder, explainer, static comparison) matched to proven landing pages." },
        { num: "03 · Prototype", title: "Scripts, Overlays & AI Video", text: "Outputs beat-by-beat scripts, on-screen text overlays, static mockups, and 6-stage AI video prototypes for fast alignment." },
        { num: "04 · Compound", title: "Feedback Memory", text: "Every strategist or editor tweak becomes a stored brand lesson — making next week's first draft even closer to shoot-ready." }
      ]
    },
    {
      tab: "Pre-Spend Creative Filter",
      title: "Scoring new video concepts before putting budget behind them",
      impact: "Focuses testing budget on high-upside variations instead of funding lookalike losers.",
      steps: [
        { num: "01 · Upload", title: "Drop Raw Cut or Script", text: "Editor or strategist uploads a finished cut or draft script before scheduling it into a testing campaign." },
        { num: "02 · Simulate", title: "Map Against Account History", text: "Creative Vector Simulator compares its hook, pacing, visuals, and copy against every past winner and burner in the account." },
        { num: "03 · Check Risk", title: "Claim & Coherence Scan", text: "Brand Brain verifies supplement wording, pricing, and landing-page offer match so zero avoidable rejections occur." },
        { num: "04 · Prioritize", title: "Ranked Test Queue", text: "Top-scoring variations get priority testing budget; weak overlaps get rewritten before spending $1." }
      ]
    },
    {
      tab: "Supplement Claim Guardrail",
      title: "Moving fast on direct-response copy without risking Meta ad account bans",
      impact: "Protects a $3M/mo ad account from policy rejections while preserving direct-response punch.",
      steps: [
        { num: "01 · Ground", title: "Approved Claim Library", text: "Brand Brain stores compliant structure/function phrasing, ingredient facts, clinical citations, and strict banned terms." },
        { num: "02 · Rewrite", title: "Compliant Punchy Hooks", text: "AI copywriters draft high-converting direct-response hooks and overlays using verified customer language — never invented claims." },
        { num: "03 · Gate", title: "Automated Policy Lint", text: "Every script, static overlay, and landing page passes automated compliance checks before reaching Launch Studio." },
        { num: "04 · Audit", title: "Traceable Evidence", text: "Every approved asset logs which verified facts and reviewers signed off." }
      ]
    },
    {
      tab: "Profit-Optimized Meta Scaling",
      title: "Shifting Meta from top-line ROAS to real first-order + LTV profit",
      impact: "Steers $3M/mo spend toward high-margin bundles and repeat-friendly buyers.",
      steps: [
        { num: "01 · Compute", title: "Real Order Gross Profit", text: "Shopify webhook calculates exact net order profit after COGS, discounts, shipping, and fulfillment costs." },
        { num: "02 · Signal", title: "Profit CAPI to Meta", text: "Cloudflare Edge Worker fires <code>AIB_GrossProfit</code> &amp; <code>AIB_GrossProfit_NewCustomer</code> without altering native Purchase events." },
        { num: "03 · Measure", title: "POAS & Early Signals", text: "Buyers judge every ad on Day 3–7 early profit predictors and true 30/60/90-day cohort payback." },
        { num: "04 · Scale", title: "Budget Response Curves", text: "Campaign budgets scale along verified marginal-profit curves with 1-tap Slack/WhatsApp approvals." }
      ]
    }
  ];

  const scenTabsEl = document.getElementById("scenario-tabs");
  const scenPanelEl = document.getElementById("scenario-panel");
  let activeScen = 0;

  function renderScenario() {
    if (!scenTabsEl || !scenPanelEl) return;
    scenTabsEl.innerHTML = SCENARIOS.map((s, i) => `
      <button class="quest" role="tab" aria-selected="${i === activeScen}" data-s="${i}">${s.tab}</button>
    `).join("");

    const s = SCENARIOS[activeScen];
    scenPanelEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:6px;">
        <h3 style="font-size:24px;">${s.title}</h3>
        <span class="tag tag-ok">${s.impact}</span>
      </div>
      <div class="scenario-steps">
        ${s.steps.map(st => `
          <div class="step-card">
            <span class="step-num">${st.num}</span>
            <h4>${st.title}</h4>
            <p>${st.text}</p>
          </div>
        `).join("")}
      </div>
      <span class="dlg-arrow" aria-hidden="true">▼</span>
    `;

    scenTabsEl.querySelectorAll("button").forEach(b => {
      b.addEventListener("click", () => {
        activeScen = Number(b.dataset.s);
        renderScenario();
      });
    });
  }
  renderScenario();

  /* 24-Hour Automated Loop Slider */
  const CLOCK_STOPS = [
    { time: "00:30", title: "Yesterday Settles — Every Number Reconciled", text: "Zero-LLM sync pulls final Shopify orders, Meta spend, refunds, COGS, and shipping into one warehouse. Nothing is guessed; yesterday locks only when all checks pass." },
    { time: "06:00", title: "Blind Video Tagging & Early-Signal Scoring", text: "New Meta ads are decomposed into visual tags and script beats; Oracle scores Day 3–7 early signals and flags creatives nearing fatigue." },
    { time: "09:00", title: "Morning Brief Lands — 2-Minute Team Review", text: "True yesterday contribution profit, Day-3 winner/loser flags, fatigued creative replacements, and 1-tap Slack/WhatsApp approval cards arrive ready for the team." },
    { time: "13:00", title: "Intraday Pacing & Stockout Watch", text: "Every 2 hours, watchers check live spend vs. conversion pace and hero SKU stock levels so budget never keeps pouring into broken links or sold-out products." },
    { time: "17:00", title: "Next-Day Creative Batch & Editor Briefs", text: "Creative Studio replenishes tested concepts with fresh hook/overlay variations, static layouts, and 1-click Google Docs briefs checked against Brand Brain." },
    { time: "22:00", title: "Profit CAPI & Spend Guardrails Active Overnight", text: "Cloudflare Profit CAPI streams real order gross profit back to Meta while deterministic safety locks protect budgets until morning." }
  ];
  const dcRange = document.getElementById("dc-range");
  const dcTime = document.getElementById("dc-time");
  const dcTitle = document.getElementById("dc-title");
  const dcText = document.getElementById("dc-text");

  function updateClock() {
    if (!dcRange) return;
    const c = CLOCK_STOPS[Number(dcRange.value)] || CLOCK_STOPS[2];
    if (dcTime) dcTime.textContent = c.time;
    if (dcTitle) dcTitle.textContent = c.title;
    if (dcText) dcText.textContent = c.text;
  }
  dcRange?.addEventListener("input", updateClock);
  updateClock();

  /* ---------- 9. SECTION 7: ALL MAIN REPOS & SYSTEMS ---------- */
  const REPOS = [
    {
      name: "AI Blocks D2C Town",
      badge: "Public · Flagship",
      badgeClass: "tag-ok",
      desc: "Complete multi-agent operating system for D2C brands & agencies across Meta Ads, Creative Studio, 6-stage video, Landing/CRO, SEO/AEO, Retention, and Founder Profit.",
      outcome: "Outcome: Turns 8 conflicting tools and hours of manual reporting into a 2-minute 9am profit brief, faster creative iteration, and guarded 1-tap ad launches.",
      links: [
        { label: "Live Showcase ↗", url: "https://useaiblocks.com/d2c/founders" },
        { label: "GitHub Repo ↗", url: "https://github.com/KevCode-Absurd/ai-blocks-ecom-os" }
      ]
    },
    {
      name: "AI Blocks (useaiblocks.com)",
      badge: "Public · Live Platform",
      badgeClass: "tag-ok",
      desc: "Free open library of ~5,500 curated AI skills, workflows, agents, and prompts with automated prompt-injection safety scanning, real before/after outputs, and a live public MCP server.",
      outcome: "Outcome: Lets founders and marketing teams discover proven workflows and plug specialist AI playbooks straight into Claude, ChatGPT, or Cursor.",
      links: [
        { label: "Live Site ↗", url: "https://useaiblocks.com/" },
        { label: "GitHub Repo ↗", url: "https://github.com/KevCode-Absurd/ai-building-blocks" }
      ]
    },
    {
      name: "Creative Engine",
      badge: "Private · Production Build",
      badgeClass: "tag-go",
      desc: "Customer-research-to-creative production pipeline: cleans raw reviews into verified buyer quotes, writes audited Meta ad scripts, builds 12-frame PDP image templates, and captures editor feedback as permanent brand rules.",
      outcome: "Outcome: Eliminates generic AI ad copy by grounding every hook, script, and image in buyers' exact words and verified product facts.",
      links: [{ label: "Demo on Request", url: "#contact" }]
    },
    {
      name: "Moonshot OS",
      badge: "Private · Production Build",
      badgeClass: "tag-go",
      desc: "Vertical-first AI operations compiler (live on Gehna Fine Jewellery) routing simple tasks to deterministic code, screening to cheap models, and diagnosis to top models with automatic failover & reliability evals.",
      outcome: "Outcome: Cuts recurring AI operating costs while locking every live action behind strict budget caps and human approval gates.",
      links: [{ label: "Demo on Request", url: "#contact" }]
    },
    {
      name: "Mercatura Client Starter",
      badge: "Public Repo",
      badgeClass: "",
      desc: "Isolated per-brand D2C workspace for creative, CRO, and SEO production with hard per-channel spend caps (text, image, video) and pilot review gates.",
      outcome: "Outcome: Gives agencies and brands predictable AI generation costs and clean human review gates before rendering full batches.",
      links: [{ label: "GitHub Repo ↗", url: "https://github.com/KevCode-Absurd/mercatura-client-starter" }]
    },
    {
      name: "ecomOS",
      badge: "Public Repo",
      badgeClass: "",
      desc: "Grounded e-commerce intelligence engine that compiles 290+ real growth playbooks into traceable, condition-scoped decision cards that auto-update when underlying sources change.",
      outcome: "Outcome: Replaces vague AI marketing advice with traceable, brand-specific playbooks tied to actual store conditions.",
      links: [{ label: "GitHub Repo ↗", url: "https://github.com/KevCode-Absurd/ecomOS" }]
    }
  ];

  const reposGridEl = document.getElementById("repos-grid");
  if (reposGridEl) {
    reposGridEl.innerHTML = REPOS.map(r => `
      <article class="repo-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <h3>${r.name}</h3>
          <span class="tag ${r.badgeClass}">${r.badge}</span>
        </div>
        <p>${r.desc}</p>
        <div class="repo-outcome">${r.outcome}</div>
        <div class="repo-foot">
          ${r.links.map(l => `<a class="btn btn-ghost btn-sm" href="${l.url}" ${l.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>${l.label}</a>`).join("")}
        </div>
      </article>
    `).join("");
  }

  /* ---------- 10. SECTION 8: CAREER TIMELINE ---------- */
  const TIMELINE = [
    {
      role: "Founder & AI Systems Engineer",
      org: "AI Blocks · AI Blocks D2C Town · Mercatura",
      date: "2026 – Present",
      points: [
        "<b>Built and shipped AI Blocks D2C Town end-to-end</b> — covering Meta Ads POAS, Creative Studio, video script analysis, pre-spend creative simulation, Profit CAPI, Landing/CRO, retention drafts, and Cloudflare BYOC deployment on live D2C brands.",
        "<b>Founded &amp; launched useaiblocks.com</b> (~5,500 curated AI workflows + public MCP server) and built standalone production pipelines (<i>Creative Engine</i> &amp; <i>Moonshot OS</i>)."
      ]
    },
    {
      role: "Technology Consulting Analyst (Data Products — AI Agent)",
      org: "Accenture",
      date: "May 2026 – Oct 2026",
      points: [
        "<b>Part of a 30-member engineering &amp; consulting team</b> building a production AI agent delivering executive market insights across EMEA &amp; Americas.",
        "<b>Owned stakeholder requirements and authored the complete end-to-end design document</b> for the entire AI agent engagement before leaving to build D2C AI systems full-time."
      ]
    },
    {
      role: "Strategy & GTM Intern (Grade: A)",
      org: "Ola Electric — Roadster Launch",
      date: "Summer Internship",
      points: [
        "<b>Allocated ₹1–2 Cr across 60+ creators</b> using a CPV &amp; engagement-driven data model.",
        "<b>Built a 100-city tiered launch rollout</b> and centralized compliance tracking across 1,175+ stores."
      ]
    },
    {
      role: "Media Buyer & Meta Advertiser",
      org: "Brandslane",
      date: "Oct 2020 – May 2024",
      points: [
        "<b>Managed 1,000+ Meta campaigns and ₹3 Cr+ in ad spend</b>, reaching 600M+ accounts and driving <b>$5M+ in client sales</b> across 10+ brands.",
        "<b>Scaled Gehna 1,400% (₹5L → ₹80L/mo, AOV +62%)</b>, <b>Oceedee 700% (₹5L → ₹35L/mo, repeat rate 10% → 30%)</b>, and <b>SendMails +233% in 4 months</b>; architected Meta ads for <b>Save My Exams (15M+ MAU)</b>.",
        "<b>Lifted ROAS 4x → 6x, website CVR +50%</b>, and cut CPLPV by 76%, Cost per ATC by 40%, and CPA by 60%+."
      ]
    },
    {
      role: "Founder & Growth Consultant",
      org: "Xperuse · Peach Bucket (D2C) · AbsurdAI",
      date: "2020 – 2024",
      points: [
        "<b>Generated ₹80L+ consulting revenue at 90%+ net margin</b> (Xperuse); grew a US Fintech startup from 0 to 30K+ organic search volume; freelanced as growth marketer for Flexiple.",
        "<b>Operated Peach Bucket end-to-end</b> (sourcing → Meta ad testing → fulfillment) profitably at 15% net margin; built early AI lead-gen chatbots &amp; growth help desk (AbsurdAI)."
      ]
    }
  ];

  const tlEl = document.getElementById("timeline");
  if (tlEl) {
    tlEl.innerHTML = TIMELINE.map(t => `
      <article class="tl-item">
        <div class="tl-head">
          <h3>${t.role}</h3>
          <span class="tl-date">${t.date}</span>
        </div>
        <p class="tl-org">${t.org}</p>
        <ul>${t.points.map(p => `<li>${p}</li>`).join("")}</ul>
      </article>
    `).join("");
  }
})();
