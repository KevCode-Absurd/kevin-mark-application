/* Kevin Mark D'Rozario — Interactive CV
   Space Grotesk + Plus Jakarta Sans | Real HD Agent Sprites | Live Multi-Agent Handoffs */

(function () {
  "use strict";

  /* ---------- 1. THEME TOGGLE ---------- */
  const html = document.documentElement;
  const modeBtn = document.getElementById("mode");
  const saved = (() => { try { return localStorage.getItem("km-theme"); } catch { return null; } })();
  if (saved === "night" || saved === "day") html.setAttribute("data-theme", saved);

  modeBtn?.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "night" ? "day" : "night";
    html.setAttribute("data-theme", next);
    try { localStorage.setItem("km-theme", next); } catch {}
  });

  /* ---------- 2. SCROLL PROGRESS ---------- */
  const prog = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog && h > 0) prog.style.width = Math.min(100, Math.max(0, (window.scrollY / h) * 100)) + "%";
  }, { passive: true });

  /* ---------- 3. COPY EMAIL & PRINT ---------- */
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
    try { await navigator.clipboard.writeText(email); showToast("Copied: " + email); }
    catch { showToast("Email: " + email); }
  }
  document.getElementById("copy-email-hero")?.addEventListener("click", copyEmail);
  document.getElementById("copy-email-foot")?.addEventListener("click", copyEmail);
  document.getElementById("print-btn")?.addEventListener("click", () => window.print());

  /* ---------- 4. SECTION 1: 8 VERIFIED, DATA-RICH APP SCREENS ---------- */
  const SCREENS = [
    {
      tab: "Video & Hooks",
      role: "For Strategists & Editors",
      title: "6-Stage AI Video & Hook Pack Studio",
      url: "Creative Studio → Video Ads & Hook Packs",
      img: "assets/shots/creative-video.webp",
      pain: "Editors lose hours staring at blank briefs while high-spend Meta accounts need fresh 3-second hooks, scripts, overlays, and video variations every week.",
      outcomes: [
        "<b>Generates 12 opening hooks at once</b> split across visual, voiceover, creator, and pattern-break styles grounded in real brand files.",
        "<b>Runs a 6-stage video ad pipeline</b> from script and beat-by-beat storyboard to AI avatars and rendered video clips — or lets editors paste their own script.",
        "<b>Exports structured editor briefs to Google Docs in 1 click</b> so strategists and editors move from idea to cut in minutes."
      ],
      tech: "Claude + Gemini video scripting, avatar references, Brand Brain claim checks, and Google Docs export."
    },
    {
      tab: "Autonomous Launch",
      role: "For Editors & Media Buyers",
      title: "Drop-In Launch Studio (Drive → Meta)",
      url: "Meta Ads → Launch Studio",
      img: "assets/shots/launch.webp",
      pain: "Turning finished editor cuts into properly structured Meta test campaigns with clean copy variations, headlines, UTMs, and landing pages is slow and error-prone.",
      outcomes: [
        "<b>Drop finished MP4s/statics or paste a Google Drive link</b> to auto-generate 5 primary copy variations, 5 headlines, naming conventions, and landing-page routing.",
        "<b>Supports voice or text instructions</b> (e.g. 'use ABO, start with 5% budget, push gross profit/order') while locking Meta enhancements OFF when desired.",
        "<b>Stages compliant paused campaigns</b> ready for human review before spending $1."
      ],
      tech: "Gemini vision & voice + Claude copywriting + Meta MCP with pre-flight naming and tracking checks."
    },
    {
      tab: "Ad Library Intel",
      role: "For Research & Strategy",
      title: "Synced Meta Ad Library & Hook/Hold Analytics",
      url: "Meta Ads → Ad Library & Deep Dive",
      img: "assets/shots/ads.webp",
      pain: "Native Ads Manager buries creative insights across disconnected columns, hiding which visual formats, hooks, and offers actually drive profit per dollar spent.",
      outcomes: [
        "<b>Browses synced Meta ads with visual previews, hook/hold metrics, and unbiased creative tags</b> — built for fast creative research.",
        "<b>Decomposes every video into timestamped script beats</b> (hook, problem, reveal, social proof, offer, CTA) without letting performance bias the labels.",
        "<b>Surfaces real profit per $1 of ad spend</b> alongside campaign spend concentration and ROAS distribution."
      ],
      tech: "Direct Meta Graph API & Ad Library ingestion at $0 LLM cost + blind Gemini multimodal video tagging."
    },
    {
      tab: "Creative Simulator",
      role: "For Media Buyers & Strategists",
      title: "Pre-Spend Creative Vector Simulator",
      url: "Intelligence → Creative Simulator",
      img: "assets/shots/simulator.webp",
      pain: "At $3M/mo spend, launching creative concepts that resemble past burners wastes tens of thousands before you catch the pattern.",
      outcomes: [
        "<b>Separates evergreen winners from fast burners</b> across your historical creative universe and highlights hidden high-ROAS gems to scale next.",
        "<b>Maps new creative uploads against historical winners/losers pre-spend</b> and lets teams click 'Clone DNA → Studio' to spin fresh variations from top formats.",
        "<b>Backtested honestly on 30-day walk-forward windows</b> so buyers see real accuracy, not black-box guesses."
      ],
      tech: "Dual-space semantic + performance vector projection with deterministic walk-forward backtests."
    },
    {
      tab: "Early Signals",
      role: "For Media Buyers",
      title: "Oracle Forecasts & Early Kill/Scale Signals",
      url: "Intelligence → Oracle Forecasts",
      img: "assets/shots/oracle.webp",
      pain: "Waiting two weeks to judge a new ad bleeds budget on losers and delays scaling breakout winners at $100K/day.",
      outcomes: [
        "<b>Forecasts 7-, 14-, and 30-day spend, revenue, ROAS, and gross profit after ads</b> with explicit likely ranges per campaign.",
        "<b>Learns which Day 3–7 early metrics</b> (thumbstop, watch depth, CTR, ATC cost) actually predict Day 14–28 profit in your account.",
        "<b>Labels confidence transparently</b> ('Measured' vs. 'Borrowed') so buyers know when to trust a signal."
      ],
      tech: "Cross-validated statistical modeling in Python — zero LLM math hallucinations."
    },
    {
      tab: "Profit & POAS",
      role: "For Growth & Leadership",
      title: "True Campaign Profit (POAS) vs. Break-Even",
      url: "Intelligence → Profit & P&L",
      img: "assets/shots/profit.webp",
      pain: "Platform ROAS hides COGS, discounts, shipping, payment fees, and refunds — making high-discount ads look profitable while draining cash.",
      outcomes: [
        "<b>Reconciles Meta spend directly against Shopify orders and SKU costs</b> to show exact profit after ads per campaign.",
        "<b>Visualizes every campaign against break-even ROAS</b> with 7-day daily trend bars so bleeders jump out immediately.",
        "<b>Pairs with a Profit CAPI Edge Worker</b> that sends real order gross profit back to Meta without touching your native Purchase pixel."
      ],
      tech: "Reconciled Shopify + Meta warehouse + Cloudflare Profit CAPI worker."
    },
    {
      tab: "Live Agent Town",
      role: "For the Whole Team",
      title: "Multi-Agent Workspace & Live Town Feed",
      url: "D2C Town → Live Agent Operations",
      img: "assets/shots/town.webp",
      pain: "Creative, media buying, Shopify inventory, and tracking live in silos — so ads keep spending on low-stock SKUs or broken pixels.",
      outcomes: [
        "<b>Every specialist agent watches one part of the business</b> and posts concise, verified updates to one shared Town feed.",
        "<b>Tracking health, 30-day profit after ads, and calls waiting</b> stay visible in a single top strip with zero tab-hopping.",
        "<b>Runs both online (Cloudflare BYOC web app) and locally (native desktop app &amp; mobile PWA).</b>"
      ],
      tech: "Always-on scheduled syncs, cross-agent watchers, and local/cloud encrypted state."
    },
    {
      tab: "Agent Command",
      role: "For Ops & Engineering",
      title: "Multi-Agent Command & Routing Plane",
      url: "Control Plane → Agent Command",
      img: "assets/shots/agent-os.webp",
      pain: "Autonomous AI workflows fail silently when agents overwrite each other, spam noisy Slack messages, or rack up runaway token bills.",
      outcomes: [
        "<b>Clean 3-stage pipeline:</b> 6 domain specialists gather facts → 1 Orchestrator ranks strictly by dollars at stake → 1 Comms Agent routes crisp role-scoped briefs.",
        "<b>Hard autonomy controls per agent</b> (observe / ask / auto) ensure zero unapproved live ad-account mutations.",
        "<b>Zero-LLM data plumbing</b> moves Meta, Shopify, and GA4 data in code so LLM spend goes strictly to creative &amp; reasoning."
      ],
      tech: "Multi-agent orchestrator, zero-LLM remote MCP connectors, and 1-tap Slack/WhatsApp approvals."
    }
  ];

  const appTabsEl = document.getElementById("app-tabs");
  const scrImg = document.getElementById("scr-img");
  const scrUrl = document.getElementById("scr-url");
  const scrCount = document.getElementById("scr-count");
  const scrProg = document.getElementById("scr-prog");
  const scrCard = document.getElementById("scr-card");
  let scrIdx = 0;

  function renderScreen() {
    const s = SCREENS[scrIdx];
    if (appTabsEl) {
      appTabsEl.innerHTML = SCREENS.map((item, i) => `
        <button class="tab-btn" role="tab" aria-selected="${i === scrIdx}" data-i="${i}">${item.tab}</button>
      `).join("");
      appTabsEl.querySelectorAll("button").forEach(b => {
        b.addEventListener("click", () => { scrIdx = Number(b.dataset.i); renderScreen(); });
      });
    }
    if (scrImg) {
      scrImg.style.opacity = "0.35";
      scrImg.src = s.img;
      scrImg.alt = s.title;
      scrImg.onload = () => { scrImg.style.opacity = "1"; };
      setTimeout(() => { scrImg.style.opacity = "1"; }, 180);
    }
    if (scrUrl) scrUrl.textContent = s.url;
    if (scrCount) scrCount.textContent = `${scrIdx + 1} / ${SCREENS.length}`;
    if (scrProg) scrProg.style.width = (((scrIdx + 1) / SCREENS.length) * 100) + "%";
    if (scrCard) {
      scrCard.innerHTML = `
        <span class="tag tag-go">${s.role}</span>
        <h3>${s.title}</h3>
        <p class="scr-pain"><b>The bottleneck:</b> ${s.pain}</p>
        <ul class="scr-outcomes">${s.outcomes.map(o => `<li>${o}</li>`).join("")}</ul>
        <p class="scr-tech"><b>Under the hood:</b> ${s.tech}</p>
        <span class="dlg-arrow" aria-hidden="true">▼</span>
      `;
    }
  }
  document.getElementById("scr-prev")?.addEventListener("click", () => { scrIdx = (scrIdx - 1 + SCREENS.length) % SCREENS.length; renderScreen(); });
  document.getElementById("scr-next")?.addEventListener("click", () => { scrIdx = (scrIdx + 1) % SCREENS.length; renderScreen(); });
  renderScreen();

  /* ---------- 5. SECTION 2: MEET THE SPECIALIST AGENTS (with Real HD Sprites) ---------- */
  const AGENTS = [
    {
      name: "Creative & Video Producer",
      short: "Video, scripts, overlays & variations",
      sprite: "assets/sprites/painter.png",
      quote: "“Give me your top 3 winners or raw buyer reviews — I'll hand your editors 12 fresh 3-second hooks, scripts, text overlays, static variations, and 6-stage video prototypes.”",
      owns: "Turns historical winner DNA and verified customer reviews into shoot-ready video scripts, on-screen overlay copy, static ad variations, and AI video/avatar prototypes.",
      helps: "Strategists & editors stop staring at blank docs; 1-click Google Docs briefs and feedback memory turn every editor correction into a permanent brand rule.",
      tools: "Claude · Gemini Video/Vision · 6-Stage Video Pipeline · Static Renderer · Google Docs",
      handsTo: ["Brand Brain Guardrail", "Meta Media Buyer"]
    },
    {
      name: "Meta Ad Library & Research Scout",
      short: "Blind video tagging & competitor intel",
      sprite: "assets/sprites/scout.png",
      quote: "“I watch every video ad without seeing its ROAS first — tagging hooks, pacing, offers, and script beats cleanly so hindsight never biases your creative research.”",
      owns: "Ingests Meta Ad Library & account creative history, deduplicates every copy/carousel variant, and breaks videos into timestamped beats (hook, problem, reveal, proof, offer, CTA).",
      helps: "Shows strategists *which* exact visual elements, hooks, and offers actually drive ROAS lift across thousands of dollars in historical spend.",
      tools: "Meta Ad Library · Meta Graph API · Blind Gemini Multimodal Tagging · Element Regressions",
      handsTo: ["Creative & Video Producer", "Early Signals Oracle"]
    },
    {
      name: "Meta Media Buyer & Launcher",
      short: "Testing, kill/scale, POAS & launches",
      sprite: "assets/sprites/adbuyer.png",
      quote: "“I watch live spend every 2 hours, stage clean paused launches straight from Google Drive, and rank every move by real gross profit — never vanity ROAS.”",
      owns: "Audits Meta campaigns, ad sets, and creatives against break-even POAS; builds budget-scaling curves, Value Rules, kill/scale queues, and pre-checked Launch Studio tickets.",
      helps: "Media buyers eliminate manual Ads Manager setup errors, scale along proven diminishing-returns curves, and optimize Meta on profit via Profit CAPI.",
      tools: "Meta Marketing API · Meta MCP · Profit CAPI Worker · Budget Response Curves",
      handsTo: ["Coordinator Agent", "Early Signals Oracle"]
    },
    {
      name: "Simulator & Early Signals Oracle",
      short: "Pre-spend scoring & Day 3–7 calls",
      sprite: "assets/sprites/oracle.png",
      quote: "“Before you spend $10K testing a new cut, I map it against every past winner and burner — then flag Day 3–7 early winners before fatigue hits.”",
      owns: "Runs the Pre-Spend Creative Vector Simulator and cross-validated Early Signals engine to predict 14–28 day ROAS/POAS from early thumbstop, watch depth, CTR, and ATC cost.",
      helps: "Protects testing budgets at high daily spend by filtering lookalike losers pre-spend and surfacing breakout creatives days earlier.",
      tools: "Python / NumPy · 30-Day Walk-Forward Backtests · 5-Fold CV Early-Signal Models",
      handsTo: ["Meta Media Buyer", "Creative & Video Producer"]
    },
    {
      name: "Brand Brain & Claim Guardrail",
      short: "Fact-checking & supplement compliance",
      sprite: "assets/sprites/librarian.png",
      quote: "“In supplements, one unapproved medical claim or mismatched landing-page offer risks a $3M/mo ad account. Nothing gets past me unchecked.”",
      owns: "Maintains the brand's canonical facts, approved claims, banned phrases, offers, and tone — fact-checking every script, overlay, static ad, landing page, and email before launch.",
      helps: "Lets creative teams push aggressive direct-response hooks at high velocity without triggering Meta policy bans or contradictory offers.",
      tools: "Grounded Brand Brain · Compliance Linter · Cross-Channel Coherence Loop",
      handsTo: ["Creative & Video Producer", "Coordinator Agent"]
    },
    {
      name: "Shopify & Profit Specialist",
      short: "Orders, COGS, repeat cohorts & stock",
      sprite: "assets/sprites/keeper.png",
      quote: "“Meta says you made $40K yesterday. Shopify + COGS + refunds say you kept $11.4K — and your hero SKU has 4 days of stock left.”",
      owns: "Reconciles Shopify orders, COGS, shipping, refunds, 30/60/90-day repeat buyer cohorts, and SKU inventory levels at $0 LLM cost.",
      helps: "Prevents paid media from scaling low-margin promos or out-of-stock SKUs and gives leadership an exact 9am contribution-profit number.",
      tools: "Shopify API / MCP · DuckDB Warehouse · Klaviyo Drafts · Inventory Watchers",
      handsTo: ["Meta Media Buyer", "Coordinator Agent"]
    },
    {
      name: "Coordinator & Comms Agent",
      short: "Ranks by $ at stake & 1-tap approvals",
      sprite: "assets/sprites/mayor.png",
      quote: "“Six specialists find 40 things overnight. I cross-check conflicts, rank strictly by dollars at stake, and send your team one calm 9am list with 1-tap Slack approvals.”",
      owns: "Synthesizes findings across all specialist agents, resolves cross-channel conflicts, enforces hard safety locks, and delivers role-scoped briefs with reversible audit undo.",
      helps: "Eliminates alert fatigue — strategists, editors, buyers, and founders see only the high-leverage calls that need their yes or no.",
      tools: "Orchestrator · 1-Tap Slack & WhatsApp Webhooks · Hash-Chained Audit Undo",
      handsTo: ["Your Strategists, Editors & Media Buyers"]
    }
  ];

  const partyListEl = document.getElementById("party-list");
  const partyCardEl = document.getElementById("party-card");
  let activeAgent = 0;

  function renderAgent() {
    if (!partyListEl || !partyCardEl) return;
    partyListEl.innerHTML = AGENTS.map((a, i) => `
      <button class="agent-btn" role="tab" aria-selected="${i === activeAgent}" data-a="${i}">
        <img src="${a.sprite}" alt="" />
        <div>
          <b>${a.name}</b>
          <span>${a.short}</span>
        </div>
      </button>
    `).join("");

    const a = AGENTS[activeAgent];
    partyCardEl.innerHTML = `
      <div class="agent-hero">
        <div class="agent-portrait"><img src="${a.sprite}" alt="${a.name}" /></div>
        <div>
          <h3>${a.name}</h3>
          <p class="agent-role">${a.short}</p>
        </div>
      </div>
      <p class="agent-say">${a.quote}</p>
      <div class="agent-grid">
        <div class="ag-box">
          <small>What It Owns</small>
          <p>${a.owns}</p>
        </div>
        <div class="ag-box">
          <small>How It Helps Your Team</small>
          <p>${a.helps}</p>
        </div>
      </div>
      <div class="ag-box">
        <small>APIs, LLMs &amp; Engines</small>
        <p>${a.tools}</p>
      </div>
      <div class="agent-talks">
        <b>Hands off to →</b>
        ${a.handsTo.map(h => `<span class="tag tag-go">${h}</span>`).join("")}
      </div>
    `;

    partyListEl.querySelectorAll("button").forEach(b => {
      b.addEventListener("click", () => { activeAgent = Number(b.dataset.a); renderAgent(); });
    });
  }
  renderAgent();

  /* ---------- 6. SECTION 3: LIVE MULTI-AGENT HANDOFF SIMULATOR ---------- */
  const SCENARIOS = [
    {
      tab: "Fatiguing Hero Video",
      title: "Replacing a fatiguing $30K/day supplement video before CPA spikes",
      messages: [
        { who: "Early Signals Oracle", sprite: "assets/sprites/oracle.png", route: "Oracle → Ad Library Scout", text: "<strong>Fatigue warning:</strong> Hero UGC video #412 dropped thumbstop from 34% → 21% over 72h while frequency hit 3.4. Forecast CPA crosses target in 2 days." },
        { who: "Ad Library Scout", sprite: "assets/sprites/scout.png", route: "Scout → Creative Producer", text: "Extracted winning DNA from #412: <strong>0–3s split-screen fatigue hook</strong>, 4–9s clinical ingredient overlay, 12s social-proof cut, and bundle-save CTA." },
        { who: "Creative & Video Producer", sprite: "assets/sprites/painter.png", route: "Producer → Brand Brain", text: "Generated <strong>10 new 3-second hook variations, updated overlay text, and 3 fresh scripts</strong> preserving the winning 4–18s body — packaged into a Google Doc brief for your editors." },
        { who: "Brand Brain Guardrail", sprite: "assets/sprites/librarian.png", route: "Brand Brain → Coordinator", text: "Checked all 10 hooks &amp; overlays: <strong>rewrote 2 borderline health-claim phrases</strong> into compliant structure/function copy. Zero banned claims remaining." }
      ],
      ticket: {
        label: "1-Tap Approval Ready · Sent to Strategist & Buyer",
        title: "Approve 10 Hook & Overlay Variations + Editor Brief",
        rows: [
          ["Projected waste avoided", "$18K–$35K / wk"],
          ["Deliverable ready", "Google Doc + 3 Scripts + Overlays"],
          ["Compliance check", "10/10 Passed ✓"],
          ["Launch mode", "Paused ABO test on approval"]
        ],
        approvedMsg: "Approved! Editor Google Doc shared & Launch Studio pre-loaded (audit logged)."
      }
    },
    {
      tab: "Weekly Creative & Video Sprint",
      title: "Powering strategists & editors to ship 3x more variations per week",
      messages: [
        { who: "Ad Library Scout", sprite: "assets/sprites/scout.png", route: "Scout → Creative Producer", text: "Mined <strong>480 verified 5-star Shopify reviews + Meta Ad Library trends</strong>: buyers keep mentioning 'afternoon crash without jitters' — an angle only 4% of current spend tests." },
        { who: "Creative & Video Producer", sprite: "assets/sprites/painter.png", route: "Producer → Simulator", text: "Drafted <strong>18 diverse test concepts</strong> (UGC hooks, founder explainer, static comparison overlays, and 6-stage AI video prototypes) using buyers' exact words." },
        { who: "Creative Simulator", sprite: "assets/sprites/oracle.png", route: "Simulator → Brand Brain", text: "Scored all 18 concepts pre-spend against account history: <strong>top 6 concepts match high-hold-up winner clusters</strong>; flagged 4 lookalike overlaps to drop." },
        { who: "Coordinator Agent", sprite: "assets/sprites/mayor.png", route: "Coordinator → Strategist", text: "Ranked top 6 concepts by expected margin upside and attached matching advertorial landing pages + editor shot lists." }
      ],
      ticket: {
        label: "Weekly Sprint Packet · Ready for Editors",
        title: "Queue Top 6 Pre-Scored Video & Static Variations",
        rows: [
          ["Brief turnaround", "2 days → 12 mins"],
          ["Pre-spend filter", "6 high-upside / 4 overlaps cut"],
          ["Assets prepared", "Scripts · Overlays · AI Video Prototypes"],
          ["Landing page scent", "Matched & verified ✓"]
        ],
        approvedMsg: "Queued! Top 6 briefs pushed to editors & Creative Studio backlog updated."
      }
    },
    {
      tab: "Day-3 Early Kill / Scale",
      title: "Cutting losers on Day 4 and scaling a breakout ad before budget leaks",
      messages: [
        { who: "Shopify & Profit Specialist", sprite: "assets/sprites/keeper.png", route: "Shopify → Media Buyer", text: "Reconciled yesterday's real orders, COGS &amp; shipping: <strong>break-even ROAS is 1.82x</strong>. Bundle offer drives +38% higher first-order gross profit." },
        { who: "Early Signals Oracle", sprite: "assets/sprites/oracle.png", route: "Oracle → Media Buyer", text: "<strong>Day-4 Early Signals complete:</strong> Ad #884 (new overlay hook) is top-quartile on hold rate + ATC cost (91% probability of >2.4x POAS). 3 sibling tests are bottom-decile." },
        { who: "Meta Media Buyer", sprite: "assets/sprites/adbuyer.png", route: "Buyer → Coordinator", text: "Checked budget response curve: ASC Prospecting has <strong>+$8,500/day profitable headroom</strong> before marginal returns dip. Drafted pauses on the 3 bleeders." },
        { who: "Coordinator Agent", sprite: "assets/sprites/mayor.png", route: "Coordinator → Slack", text: "Verified pixel health (96/100) and SKU stock (>28 days cover). Bundled into one 1-tap Slack approval card." }
      ],
      ticket: {
        label: "1-Tap Slack / Console Ticket",
        title: "Pause 3 Bleeders + Graduate Winner #884 (+$8.5K/d)",
        rows: [
          ["Daily waste cut", "$2,400 / day"],
          ["Winner confidence", "91% Early-Signal score"],
          ["Tracking & stock guard", "96/100 Pixel · 28d Stock ✓"],
          ["Rollback", "1-click audit undo"]
        ],
        approvedMsg: "Executed via guarded Meta API! 3 bleeders paused & #884 promoted (undo ready)."
      }
    },
    {
      tab: "Low-Stock & Offer Leak",
      title: "Stopping $14K/day of Meta spend from hitting a nearly sold-out SKU",
      messages: [
        { who: "Shopify & Profit Specialist", sprite: "assets/sprites/keeper.png", route: "Shopify → Watchdog", text: "<strong>Inventory alert:</strong> Hero 60-day supplement tub just dropped to <strong>3.8 days of stock</strong> at current velocity; next batch arrives in 11 days." },
        { who: "Meta Media Buyer", sprite: "assets/sprites/adbuyer.png", route: "Buyer → Brand Brain", text: "Found <strong>6 active ad sets ($14,200/day)</strong> sending cold traffic directly to that SKU's PDP." },
        { who: "Brand Brain Guardrail", sprite: "assets/sprites/librarian.png", route: "Brand Brain → Creative Producer", text: "Identified in-stock 30-day starter pack + subscription bundle with 45 days inventory and verified offer parity on PDP." },
        { who: "Coordinator Agent", sprite: "assets/sprites/mayor.png", route: "Coordinator → Buyer & Founder", text: "Drafted throttle on 60-day SKU ad sets and redirected budget to in-stock starter bundle creatives — waiting for 1-tap sign-off." }
      ],
      ticket: {
        label: "Urgent Leak Guard · P0 Priority",
        title: "Shift $14.2K/d from Low-Stock SKU → In-Stock Bundle",
        rows: [
          ["Stockout prevented", "7 days before replenishment"],
          ["Spend protected", "$14,200 / day"],
          ["Offer/LP coherence", "Verified match ✓"],
          ["Human control", "Waits for your tap"]
        ],
        approvedMsg: "Confirmed! Ad sets throttled and in-stock bundle creatives activated cleanly."
      }
    }
  ];

  const scenTabsEl = document.getElementById("scen-tabs");
  const hTitleEl = document.getElementById("h-title");
  const msgListEl = document.getElementById("msg-list");
  const ticketBoxEl = document.getElementById("ticket-box");
  let activeScen = 0;
  let timers = [];

  function clearTimers() { timers.forEach(t => clearTimeout(t)); timers = []; }

  function playScenario() {
    clearTimers();
    const s = SCENARIOS[activeScen];

    if (scenTabsEl) {
      scenTabsEl.innerHTML = SCENARIOS.map((item, i) => `
        <button class="scen-btn" role="tab" aria-selected="${i === activeScen}" data-s="${i}">${item.tab}</button>
      `).join("");
      scenTabsEl.querySelectorAll("button").forEach(b => {
        b.addEventListener("click", () => { activeScen = Number(b.dataset.s); playScenario(); });
      });
    }

    if (hTitleEl) hTitleEl.textContent = s.title;

    if (msgListEl) {
      msgListEl.innerHTML = s.messages.map((m, i) => `
        <div class="msg" id="hmsg-${i}">
          <div class="msg-av"><img src="${m.sprite}" alt="${m.who}" /></div>
          <div>
            <div class="msg-head">
              <b>${m.who}</b>
              <span class="msg-route">${m.route}</span>
            </div>
            <p class="msg-body">${m.text}</p>
          </div>
        </div>
      `).join("");

      s.messages.forEach((_, i) => {
        const t = setTimeout(() => {
          msgListEl.querySelectorAll(".msg").forEach(el => el.classList.remove("active"));
          const el = document.getElementById("hmsg-" + i);
          if (el) { el.classList.add("show", "active"); }
        }, i * 320 + 60);
        timers.push(t);
      });
    }

    if (ticketBoxEl) {
      const tk = s.ticket;
      ticketBoxEl.innerHTML = `
        <span class="tag tag-go">${tk.label}</span>
        <h4>Human-in-the-Loop Ticket</h4>
        <p class="ticket-title">${tk.title}</p>
        <ul class="ticket-rows">
          ${tk.rows.map(r => `<li><span>${r[0]}</span><b>${r[1]}</b></li>`).join("")}
        </ul>
        <div class="ticket-actions">
          <button class="btn btn-go btn-sm" type="button" id="tk-approve">Approve ✓</button>
          <button class="btn btn-ghost btn-sm" type="button" id="tk-reject">Reject</button>
        </div>
        <div class="ticket-status" id="tk-status"></div>
      `;
      const statusEl = document.getElementById("tk-status");
      document.getElementById("tk-approve")?.addEventListener("click", () => {
        if (statusEl) { statusEl.textContent = tk.approvedMsg; statusEl.classList.add("show"); }
      });
      document.getElementById("tk-reject")?.addEventListener("click", () => {
        if (statusEl) { statusEl.textContent = "Rejected — zero changes made. Feedback saved to agent memory."; statusEl.classList.add("show"); }
      });
    }
  }

  document.getElementById("h-replay")?.addEventListener("click", playScenario);
  playScenario();

  /* ---------- 7. SECTION 4: EXPERIENCE TIMELINE (AI FIRST, NO D2C CLIENT NAMES) ---------- */
  const TIMELINE = [
    {
      role: "Independent AI Systems Engineer (Meta Ads & E-Com Automation)",
      org: "Production AI Apps, Agents & Creative Pipelines",
      date: "2026 – Present",
      points: [
        "<b>Built an end-to-end multi-agent D2C operating system</b> powering video generation, hook/script packs, text overlays, static variations, Meta Ad Library analysis, pre-spend creative simulation, Early Signals, Launch Studio, and Profit CAPI.",
        "<b>Engineered a customer-research-to-creative pipeline</b> that mines verified buyer reviews into audited Meta ad scripts, 12-frame PDP image templates, and persistent brand rules learned from editor feedback.",
        "<b>Shipped across cloud web apps (Cloudflare Workers + R2), native desktop, mobile PWA, and custom MCP servers</b> — moving Meta, Shopify, Klaviyo, and GA4 data in code at $0 LLM token cost."
      ]
    },
    {
      role: "Technology Consulting Analyst — C-Suite AI Agent",
      org: "Accenture · Data Products",
      date: "May 2026 – Oct 2026",
      points: [
        "<b>Built a production C-suite AI agent</b> delivering automated commercial and market insights to Accenture leadership across <b>EMEA and Americas</b>.",
        "<b>Owned stakeholder requirements and authored the complete end-to-end system design document</b> before leaving to build D2C AI systems full-time."
      ]
    },
    {
      role: "Strategy & GTM Intern (Grade: A)",
      org: "Ola Electric · Roadster Launch",
      date: "Summer Internship",
      points: [
        "<b>Allocated ₹1–2 Cr across 60+ video creators</b> using a quantitative CPV and engagement data model.",
        "<b>Rolled out a 100-city tiered launch framework</b> and centralized operational compliance tracking across <b>1,175+ stores</b>."
      ]
    },
    {
      role: "Performance Marketer & Meta Media Buyer",
      org: "D2C E-Commerce, Subscription & Growth Accounts",
      date: "Oct 2020 – May 2024",
      points: [
        "<b>Managed 1,000+ Meta campaigns and ₹3 Cr+ in ad spend</b>, reaching <b>600M+ unique accounts</b> and driving <b>$5M+ in client revenue</b> (30,000+ orders, 12M+ site visits).",
        "<b>Scaled a fine jewelry D2C brand 1,400% (₹5L → ₹80L/mo)</b> while lifting AOV +62% and monthly orders 13x (42 → 551/mo) through systematic creative &amp; offer testing.",
        "<b>Scaled a women's apparel D2C brand 700% (₹5L → ₹35L/mo)</b> while tripling repeat buyer rate (10% → 30%) and lifting profit margins +10%.",
        "<b>Doubled online sales for 10+ e-com brands in &lt;6 months</b> — lifting ROAS 4x → 6x, Shopify/store CVR +50%, and cutting CPLPV 76%, Cost per ATC 40%, and CPA &gt;60%.",
        "<b>Architected Meta ads for a UK EdTech subscription platform (15M+ monthly users)</b>, scaled a SaaS product +233% in 4 months, and launched &amp; operated my own physical D2C store end-to-end at 15% net margin."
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

  /* ---------- 8. SECTION 1: PUBLIC REPOSITORIES & SHIPPED FUNCTIONALITIES ---------- */
  const REPOS = [
    {
      name: "D2C Ad & Operations OS",
      badge: "Public Repo · Flagship",
      badgeClass: "tag-ok",
      desc: "Full-stack multi-agent app (Cloudflare BYOC web app, native desktop app, mobile PWA) built with Python, DuckDB, Claude, Gemini, Meta Marketing API, Meta CAPI, and Shopify MCP.",
      bullets: [
        "<b>Creative &amp; Video Studio:</b> 12-line 3s hook packs, 6-stage AI video pipeline (scripts, storyboards, avatars, clips), static variations, and 1-click Google Docs editor briefs.",
        "<b>Meta Ad Library &amp; Forecasting:</b> Blind Gemini video beat-tagging, Pre-Spend Creative Vector Simulator (30-day walk-forward backtests), and Day 3–7 Early Signals.",
        "<b>Guarded Execution &amp; Profit:</b> Drop-in Launch Studio (Drive → Meta), Brand Brain claim checks, Profit CAPI Worker, and 1-tap Slack/WhatsApp approvals."
      ],
      outcome: "End result: 3x faster creative &amp; video iteration, early kill/scale calls before CPA spikes, and zero-LLM daily API syncs.",
      url: "https://github.com/KevCode-Absurd/ai-blocks-ecom-os",
      cta: "Inspect Repo on GitHub ↗"
    },
    {
      name: "Mercatura Client Starter",
      badge: "Public Repo · TypeScript",
      badgeClass: "tag-go",
      desc: "Per-brand isolated TypeScript workspace for D2C ad creative, landing page CRO, and SEO workflows — engineered for predictable spend and fast human review.",
      bullets: [
        "<b>Hard Channel Budget Caps:</b> Enforces explicit per-brand caps across text, image, and video LLM/render APIs before batch jobs execute.",
        "<b>Pilot Review Gates:</b> Generates small pilot batches for strategist/editor sign-off before scaling full variation runs.",
        "<b>Clean Brand Isolation:</b> Keeps product truth, assets, prompts, and outputs cleanly separated per store."
      ],
      outcome: "End result: Predictable AI production costs with clean strategist sign-off gates before scaling creative volume.",
      url: "https://github.com/KevCode-Absurd/mercatura-client-starter",
      cta: "Inspect Repo on GitHub ↗"
    },
    {
      name: "ecomOS Intelligence Engine",
      badge: "Public Repo · Playbook RAG",
      badgeClass: "",
      desc: "Grounded e-commerce knowledge engine that compiles 290+ direct-response and growth playbooks into traceable, condition-scoped decision cards.",
      bullets: [
        "<b>Condition-Scoped Retrieval:</b> Surfaces only the tactics that match an account's real stage, margin structure, and funnel bottleneck.",
        "<b>Source-Change Invalidation:</b> Automatically flags and refreshes derived guidance whenever underlying brand or market playbooks change.",
        "<b>Evidence-Backed Outputs:</b> Links every recommendation back to its source rule so media buyers and strategists can verify the logic."
      ],
      outcome: "End result: Replaces generic LLM marketing advice with traceable, brand-specific execution playbooks.",
      url: "https://github.com/KevCode-Absurd/ecomOS",
      cta: "Inspect Repo on GitHub ↗"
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
        <ul class="repo-bullets">${r.bullets.map(b => `<li>${b}</li>`).join("")}</ul>
        <div class="repo-outcome">${r.outcome}</div>
        <div class="repo-foot">
          <a class="btn btn-go btn-sm" href="${r.url}" target="_blank" rel="noopener noreferrer">${r.cta}</a>
        </div>
      </article>
    `).join("");
  }
})();
