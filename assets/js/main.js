/* ==========================================================
   OPULENZA RESERVE — Shared JS
   ========================================================== */

/* ---------- LOTS DATA ---------- */
const LOTS = [
  {
    id: "patek-2499",
    n: "LOT I",
    name: "Patek Philippe, Ref. 2499",
    italic: "First Series",
    house: "Maison Patek Philippe",
    year: "Geneva, 1951",
    provenance: "From a Geneva estate. Single ownership since 1962.",
    heritage: "One of the most consequential perpetual calendar chronographs ever produced. Fewer than 350 examples across all four series. This first series wears its applied Arabic numerals like a quiet signature — a detail recognised only across the table.",
    rarity: "Exceptional", rarityScore: 97,
    reserve: "Reserve withheld",
    currentBid: 2840000, increment: 25000, bidders: 7,
    closes: "02 : 14 : 33",
    img: "assets/images/watch.jpg",
    notes: [
      "Yellow gold, 37.5mm",
      "Signed dial, case, and movement",
      "Original Patek Philippe extract",
      "Untouched since the 1970s service"
    ]
  },
  {
    id: "macallan-1926",
    n: "LOT II",
    name: "Macallan 1926",
    italic: "Hand-Painted",
    house: "The Macallan",
    year: "Speyside, 1986 release",
    provenance: "Cask 263. One of twelve hand-painted by Valerio Adami.",
    heritage: "Sixty years in oak, decanted into a vessel that became a canvas. The 1926 is no longer measured in bottles, but in legend. The hand-painted series sits at the apex of all whisky.",
    rarity: "Apex", rarityScore: 99,
    reserve: "Reserve withheld",
    currentBid: 1620000, increment: 20000, bidders: 11,
    closes: "06 : 41 : 02",
    img: "assets/images/lounge.jpg",
    notes: [
      "75cl, original presentation",
      "Provenance verified by The Reserve",
      "Untasted, untouched",
      "White-glove transport included"
    ]
  },
  {
    id: "northern-sloop-78",
    n: "LOT III",
    name: "78m Sloop",
    italic: "Northern European Build",
    house: "Private Build",
    year: "Delivered 2019",
    provenance: "Single-syndicate ownership. Discretion required.",
    heritage: "A vessel that has crossed three oceans without ever appearing in a brochure. Carbon mast, teak deck, an interior never photographed. Offered as a charter syndicate share — by introduction.",
    rarity: "Discreet", rarityScore: 92,
    reserve: "By introduction",
    currentBid: 9750000, increment: 100000, bidders: 4,
    closes: "11 : 22 : 50",
    img: "assets/images/hero.jpg",
    notes: [
      "78m carbon sloop",
      "Crew of fourteen, retained",
      "Berth in Porto Cervo",
      "Charter season confirmed"
    ]
  },
  {
    id: "cohiba-behike",
    n: "LOT IV",
    name: "Cohiba Behike",
    italic: "Pre-Embargo Sealed Box",
    house: "Habanos",
    year: "Pre-1962",
    provenance: "Held in private humidor at 18° since acquisition.",
    heritage: "The room knows this box without needing to be told. Twenty-four cigars, untouched, accompanied by a written line of provenance signed by three collectors.",
    rarity: "Rare", rarityScore: 88,
    reserve: "Reserve withheld",
    currentBid: 184000, increment: 2500, bidders: 9,
    closes: "18 : 05 : 11",
    img: "assets/images/velvet.jpg",
    notes: [
      "Sealed box of 24",
      "Provenance signed by three collectors",
      "Climate-controlled chain of custody",
      "Hand-delivery only"
    ]
  }
];

function formatPrice(n) {
  if (n >= 1000000) {
    const m = n / 1000000;
    return (m < 10 ? m.toFixed(2) : m.toFixed(1)) + "M";
  }
  return n.toLocaleString("en-US");
}
function lotById(id) { return LOTS.find(l => l.id === id); }

/* ---------- Threshold modal (landing) ---------- */
function openThreshold(){ const m = document.getElementById("thresholdModal"); if (m) m.classList.add("open"); }
function closeThreshold(){ const m = document.getElementById("thresholdModal"); if (m) m.classList.remove("open"); }
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-open-threshold]").forEach(b => b.addEventListener("click", openThreshold));
  document.querySelectorAll("[data-close-threshold]").forEach(b => b.addEventListener("click", closeThreshold));
  const m = document.getElementById("thresholdModal");
  if (m) m.addEventListener("click", (e) => { if (e.target === m) closeThreshold(); });

  /* nav active state */
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".floating-nav nav a").forEach(a => {
    if (a.getAttribute("data-page") === path.replace(".html","")) a.classList.add("active");
  });
});

/* ---------- Auctions list ---------- */
function renderAuctionsList(target) {
  const el = document.querySelector(target);
  if (!el) return;
  el.innerHTML = LOTS.map(l => `
    <a class="lot-row glass glow-border text-decoration-none" href="auction-lot.html?id=${l.id}">
      <div class="media"><img src="${l.img}" alt="${l.name}"></div>
      <div class="body">
        <div>
          <div class="d-flex align-items-center justify-content-between">
            <span class="eyebrow">${l.n}</span>
            <span class="live"><span class="dot"></span>Live</span>
          </div>
          <h3 class="font-display">${l.name} <span class="font-serif-lux text-gold-gradient">${l.italic}</span></h3>
          <p class="font-serif-lux text-muted-foreground mt-2">${l.provenance}</p>
        </div>
        <div class="row-meta">
          <div>
            <div class="k">Current</div>
            <div class="v price">$${formatPrice(l.currentBid)}</div>
          </div>
          <div>
            <div class="k">Reserve</div>
            <div class="font-serif-lux text-gold" style="font-size:.875rem">${l.reserve}</div>
          </div>
          <div>
            <div class="k">Closes</div>
            <div class="font-display tabular-nums" style="font-size:1.125rem">${l.closes}</div>
          </div>
          <span class="btn-luxury">Enter Lot</span>
        </div>
      </div>
    </a>
  `).join("");
}

/* ---------- Lot detail page ---------- */
function renderLotPage() {
  const id = new URLSearchParams(location.search).get("id");
  const lot = lotById(id);
  const root = document.getElementById("lotRoot");
  if (!root) return;
  if (!lot) {
    root.innerHTML = `
      <div class="container pt-5 text-center" style="padding-top:10rem !important;">
        <span class="eyebrow">— Withdrawn —</span>
        <h1 class="font-display mt-3" style="font-size:3rem">This lot is no longer <span class="font-serif-lux text-gold-gradient">in the room</span>.</h1>
        <a href="auctions.html" class="btn-luxury mt-4 d-inline-block">Return to the Auction Room</a>
      </div>`;
    return;
  }
  document.title = `${lot.name} — Opulenza Auction Room`;

  root.innerHTML = `
    <section class="position-relative w-100 overflow-hidden" style="padding-top:7rem">
      <div class="position-absolute top-0 start-0 w-100 h-100" style="z-index:0">
        <img src="${lot.img}" alt="" class="position-absolute top-0 start-0 w-100 h-100" style="object-fit:cover;opacity:.4;transform:scale(1.1)">
        <div class="position-absolute top-0 start-0 w-100 h-100" style="background:linear-gradient(to bottom, oklch(0.08 0.005 60 / 0.6), oklch(0.08 0.005 60 / 0.8), var(--background))"></div>
      </div>
      <div class="container position-relative" style="padding-top:2.5rem; padding-bottom:5rem">
        <a href="auctions.html" class="text-muted-foreground" style="font-size:10px;letter-spacing:.4em;text-transform:uppercase">← The Auction Room</a>
        <div class="row g-5 mt-3 align-items-start">
          <div class="col-lg-7 position-relative">
            <div class="position-relative glow-border rounded overflow-hidden">
              <img src="${lot.img}" alt="${lot.name}" class="w-100" style="aspect-ratio:5/4;object-fit:cover">
              <div class="position-absolute top-0 start-0 w-100 h-100" style="background:linear-gradient(to top, oklch(0.08 0.005 60 / 0.7), transparent, transparent)"></div>
              <div class="position-absolute top-0 start-0 m-3 d-flex gap-2">
                <span class="badge rounded-pill" style="font-size:9px;letter-spacing:.5em;background:oklch(0.08 0.005 60 / 0.6);color:var(--gold);border:1px solid oklch(0.78 0.13 82 / 0.3);padding:.4rem .75rem">${lot.n}</span>
                <span class="badge rounded-pill d-inline-flex align-items-center gap-2" style="font-size:9px;letter-spacing:.35em;background:oklch(0.08 0.005 60 / 0.6);color:var(--gold);border:1px solid oklch(0.78 0.13 82 / 0.2);padding:.4rem .75rem">
                  <span style="height:6px;width:6px;border-radius:999px;background:var(--gold);animation:pulse 2s infinite"></span>Live
                </span>
              </div>
            </div>
            <div class="mt-5" style="max-width:42rem">
              <span class="eyebrow">— Heritage —</span>
              <p class="font-serif-lux mt-3" style="font-size:1.35rem;line-height:1.6;color:oklch(0.6 0.02 70 / 0.9)">${lot.heritage}</p>
              <div class="gold-divider my-4"></div>
              <dl class="row g-4">
                ${[["House",lot.house],["Origin",lot.year],["Provenance",lot.provenance],["Rarity",`${lot.rarity} · ${lot.rarityScore}/100`]].map(([k,v]) => `
                  <div class="col-6">
                    <dt style="font-size:9px;letter-spacing:.4em;text-transform:uppercase;color:oklch(0.6 0.02 70 / 0.6);margin-bottom:.5rem">${k}</dt>
                    <dd class="font-serif-lux">${v}</dd>
                  </div>`).join("")}
              </dl>
              <ul class="list-unstyled mt-4">
                ${lot.notes.map(n => `<li class="d-flex align-items-center gap-3 text-muted-foreground mb-2" style="font-size:.9rem"><span style="height:1px;width:24px;background:oklch(0.78 0.13 82 / 0.4)"></span><span class="font-serif-lux">${n}</span></li>`).join("")}
              </ul>
            </div>
          </div>
          <div class="col-lg-5" id="bidPanelWrap" style="position:sticky;top:7rem"></div>
        </div>
      </div>
    </section>`;

  renderBidPanel(lot);
}

function renderBidPanel(lot) {
  const state = {
    bid: lot.currentBid + lot.increment,
    highest: lot.currentBid,
    phase: "idle",
    activity: [
      { who: "Bidder 04", amount: lot.currentBid, ago: "2m ago" },
      { who: "Bidder 02", amount: lot.currentBid - lot.increment, ago: "6m ago" },
      { who: "Bidder 07", amount: lot.currentBid - lot.increment*2, ago: "11m ago" },
    ]
  };

  function paint() {
    const wrap = document.getElementById("bidPanelWrap");
    const minBid = state.highest + lot.increment;
    if (state.bid < minBid) state.bid = minBid;

    wrap.innerHTML = `
      <div class="glass-gold bid-terminal">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <span class="eyebrow">— Bidding Terminal —</span>
          <span style="font-size:9px;letter-spacing:.35em;text-transform:uppercase;color:oklch(0.6 0.02 70 / 0.6)">Closes ${lot.closes}</span>
        </div>
        <h2 class="font-display mt-2" style="font-size:1.5rem;line-height:1.25">${lot.name} <span class="font-serif-lux text-gold-gradient">${lot.italic}</span></h2>
        <div class="row g-4 mt-3">
          <div class="col-6">
            <div class="small-k mb-2">Current Bid</div>
            <div class="now">$${formatPrice(state.highest)}</div>
          </div>
          <div class="col-6">
            <div class="small-k mb-2">Reserve</div>
            <div class="font-serif-lux text-gold">${lot.reserve}</div>
            <div class="small-k mt-1">${lot.bidders} private bidders</div>
          </div>
        </div>
        <div class="gold-divider my-4" style="width:100%"></div>
        <div class="small-k mb-2">Your Position</div>
        <div class="bid-control">
          <button class="adj" data-act="-" aria-label="Decrease">−</button>
          <div class="display">
            <div class="small-k">Offer</div>
            <div class="v">$${formatPrice(state.bid)}</div>
          </div>
          <button class="adj" data-act="+" aria-label="Increase">+</button>
        </div>
        <div class="text-center small-k mt-2">Increment $${lot.increment.toLocaleString()}</div>

        <div class="mt-4 d-flex flex-column gap-2">
          ${state.phase === "idle" ? `<button class="btn-luxury w-100" data-act="place">Place Bid</button>` : ""}
          ${state.phase === "leading" ? `
            <div class="confirmed-card">
              <div class="small-k mb-2" style="color:var(--gold)">— Confirmed —</div>
              <div class="font-serif-lux">You are currently leading this acquisition.</div>
            </div>
            <button class="btn-ghost w-100" data-act="won">Close at Hammer</button>` : ""}
          ${state.phase === "outbid" ? `
            <div class="outbid-card">
              <div class="small-k mb-2" style="color:oklch(0.78 0.13 82 / 0.8)">— Position Held —</div>
              <div class="font-serif-lux">Another collector has exceeded your position.</div>
            </div>
            <div class="row g-2 mt-1">
              <div class="col-6"><button class="btn-ghost w-100" data-act="rebid">Re-enter</button></div>
              <div class="col-6"><button class="btn-luxury w-100" data-act="increase">Increase Offer</button></div>
            </div>` : ""}
        </div>

        <div class="mt-4">
          <div class="d-flex align-items-center justify-content-between mb-3">
            <span class="small-k">Bid Activity</span>
            <span style="height:1px;flex:1;background:oklch(0.78 0.13 82 / 0.15);margin-left:1rem"></span>
          </div>
          <ul class="list-unstyled activity m-0">
            ${state.activity.map(a => `
              <li class="mb-2">
                <span class="who ${a.who==='You'?'you':''}">${a.who}</span>
                <span class="amt">$${formatPrice(a.amount)}</span>
                <span class="ago">${a.ago}</span>
              </li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="glass mt-3 p-4">
        <div class="eyebrow mb-3">— Concierge —</div>
        <ul class="list-unstyled m-0">
          ${["Private viewing","Authenticity report","Specialist consultation","White-glove transport"].map(i => `
            <li class="d-flex justify-content-between text-muted-foreground mb-2 cursor-pointer" style="font-size:.9rem">
              <span class="font-serif-lux">${i}</span>
              <span class="text-gold" style="font-size:.75rem">→</span>
            </li>`).join("")}
        </ul>
      </div>

      ${state.phase === "won" ? `
        <div class="modal-backdrop-lux open" style="z-index:1100">
          <div class="modal-card text-center p-5">
            <span class="eyebrow">— The Hammer Has Fallen —</span>
            <h3 class="font-display mt-3" style="font-size:2rem">${lot.name}</h3>
            <p class="font-serif-lux text-muted-foreground mt-2">Acquired at $${formatPrice(state.highest)}</p>
            <button class="btn-luxury mt-4" data-act="reset">Return to the Room</button>
          </div>
        </div>` : ""}
    `;

    wrap.querySelectorAll("[data-act]").forEach(b => b.addEventListener("click", e => {
      const a = b.dataset.act;
      if (a === "-") state.bid = Math.max(minBid, state.bid - lot.increment);
      else if (a === "+") state.bid += lot.increment;
      else if (a === "place") {
        state.highest = state.bid;
        state.activity = [{ who: "You", amount: state.bid, ago: "now" }, ...state.activity].slice(0,6);
        state.phase = "leading";
        setTimeout(() => {
          if (state.phase === "leading") {
            const next = state.highest + lot.increment;
            state.highest = next;
            state.activity = [{ who: "Bidder 0"+(Math.floor(Math.random()*8)+1), amount: next, ago: "now" }, ...state.activity].slice(0,6);
            state.phase = "outbid";
            paint();
          }
        }, 7500);
      }
      else if (a === "won") state.phase = "won";
      else if (a === "rebid") state.phase = "idle";
      else if (a === "increase") {
        state.bid = state.highest + lot.increment*2;
        state.highest = state.bid;
        state.activity = [{ who: "You", amount: state.bid, ago: "now" }, ...state.activity].slice(0,6);
        state.phase = "leading";
        setTimeout(() => {
          if (state.phase === "leading") {
            const next = state.highest + lot.increment;
            state.highest = next;
            state.activity = [{ who: "Bidder 0"+(Math.floor(Math.random()*8)+1), amount: next, ago: "now" }, ...state.activity].slice(0,6);
            state.phase = "outbid";
            paint();
          }
        }, 7500);
      }
      else if (a === "reset") { state.phase = "idle"; }
      paint();
    }));
  }
  paint();
}

/* ---------- Trade wizard ---------- */
const TRADE_CATEGORIES = {
  cigars:  { name: "Cigar Exchange",   italic: "Walnut, leather, amber light.",       img: "assets/images/cigar.jpg",   ambient: "burgundy" },
  whiskey: { name: "Whiskey Exchange", italic: "Liquid history, discreetly held.",    img: "assets/images/whiskey.jpg", ambient: "amber" },
  watches: { name: "Horology Exchange", italic: "Time, privately exchanged.",         img: "assets/images/watch.jpg",   ambient: "emerald" },
  yachts:  { name: "Yacht Exchange",   italic: "Coastlines, transferred privately.",  img: "assets/images/yacht.jpg",   ambient: "sapphire" }
};
const TRADE_SECTIONS = ["Asset Details","Media","Legacy & Provenance","Auction Settings","Visibility & Privacy","Verification","Review"];

function initTradeWizard() {
  const root = document.getElementById("tradeRoot");
  if (!root) return;
  const category = new URLSearchParams(location.search).get("c") || "watches";
  const cfg = TRADE_CATEGORIES[category] || TRADE_CATEGORIES.watches;
  document.title = `${cfg.name} — Opulenza`;
  document.querySelector(".ambient-layer")?.classList.add("ambient-"+cfg.ambient);

  let step = 0;
  let form = {
    title:"", brand:"", model:"", year:"", specs:"", condition:"", serial:"", location:"",
    legacy:"", generation:"1st Generation", previousOwners:"", significance:"", awards:"",
    reserve:"", opening:"", increment:"", startDate:"", endDate:"", privateOffer:true, instantPrice:"",
    identity:"anonymous", showPhoto:false, showHistory:true, membersOnly:true,
    ownershipDeclaration:"", source:"", docs:"", signature:""
  };

  document.getElementById("tradeCategoryEyebrow").textContent = cfg.name;

  function render() {
    // stepper
    const stp = document.getElementById("stepper");
    stp.innerHTML = TRADE_SECTIONS.map((s,i) => `
      <button class="step ${i===step?'active':''} ${i<step?'done':''}" data-step="${i}">
        <span class="badge">${String(i+1).padStart(2,"0")}</span>
        <span class="d-none d-md-inline">${s}</span>
        ${i < TRADE_SECTIONS.length-1 ? '<span class="line"></span>' : ''}
      </button>`).join("");
    stp.querySelectorAll(".step").forEach(b => b.addEventListener("click", () => { step = +b.dataset.step; render(); }));

    // pane
    const pane = document.getElementById("pane");
    if (step === 0) pane.innerHTML = grid([
      f("Asset Title", inp("title", form.title, "e.g. Patek Philippe Nautilus 5711/1A"), true),
      f("Category", `<div class="font-serif-lux text-gold py-3" style="border-bottom:1px solid oklch(0.78 0.13 82 / 0.2);font-size:1.15rem">${cfg.name}</div>`),
      f("Brand / Maker", inp("brand", form.brand)),
      f("Model", inp("model", form.model)),
      f("Year", inp("year", form.year, "MCMXCII")),
      f("Specifications", ta("specs", form.specs), true),
      f("Condition", inp("condition", form.condition, "Pristine · Worn with grace")),
      f("Serial / Reference Number", inp("serial", form.serial)),
      f("Current Location", inp("location", form.location, "Geneva · Discreet vault"), true),
    ]);
    else if (step === 1) pane.innerHTML = `
      <span class="eyebrow">— Cinematic Media —</span>
      <h3 class="font-display mt-3" style="font-size:1.5rem">High-resolution photography, film, and documentation.</h3>
      <div class="row g-3 mt-4">
        ${[["High Res Photos","Drop · or Browse · 12 max"],["Video","Optional · up to 90s"],["Authentication Docs","Certificates · PDF"]].map(([k,s])=>`
          <div class="col-md-4"><div class="glass-gold p-5 text-center d-flex flex-column align-items-center justify-content-center" style="border:1px dashed oklch(0.78 0.13 82 / 0.25);min-height:200px">
            <span class="font-serif-lux text-gold" style="font-size:1.5rem">✦</span>
            <p class="font-display mt-3 mb-2">${k}</p>
            <p class="small-k m-0" style="font-size:10px;letter-spacing:.35em;text-transform:uppercase;color:oklch(0.6 0.02 70 / 0.7)">${s}</p>
          </div></div>`).join("")}
      </div>
      <div class="mt-4">
        <span class="eyebrow">— Gallery Preview —</span>
        <div class="row g-2 mt-2">
          ${Array(4).fill(0).map(()=>`<div class="col-3"><div class="aspect-square" style="border:1px solid oklch(0.78 0.13 82 / 0.1);background:oklch(0.08 0.005 60 / 0.4)"></div></div>`).join("")}
        </div>
      </div>`;
    else if (step === 2) pane.innerHTML = grid([
      f("Legacy Story", ta("legacy", form.legacy, "Tell the story behind this asset. Its history, significance, ownership journey, achievements, restoration, or notable moments.", 8), true),
      f("Generation Ownership", sel("generation", form.generation, ["1st Generation","2nd Generation","3rd Generation","4th Generation","5th+ Generation"])),
      f("Number of Previous Owners", inp("previousOwners", form.previousOwners, "03")),
      f("Historical Significance", ta("significance", form.significance), true),
      f("Awards / Recognition", ta("awards", form.awards), true),
    ]);
    else if (step === 3) pane.innerHTML = grid([
      f("Reserve Price", inp("reserve", form.reserve, "On request")),
      f("Opening Bid", inp("opening", form.opening)),
      f("Bid Increment", inp("increment", form.increment)),
      f("Instant Acquisition Price", inp("instantPrice", form.instantPrice, "Optional")),
      f("Auction Start Date", inp("startDate", form.startDate, "DD · MMMM · MMXXVI")),
      f("Auction End Date", inp("endDate", form.endDate, "DD · MMMM · MMXXVI")),
      f("Private Offers Accepted", `
        <div class="d-flex gap-2 mt-2">
          <button class="btn-ghost flex-fill ${form.privateOffer?'':'opacity-50'}" data-set="privateOffer:true">Yes · Confidential offers</button>
          <button class="btn-ghost flex-fill ${!form.privateOffer?'':'opacity-50'}" data-set="privateOffer:false">No · Bids only</button>
        </div>`, true)
    ]);
    else if (step === 4) pane.innerHTML = `
      <div class="d-flex flex-column gap-4">
        <div>
          <span class="eyebrow">— Identity Preference —</span>
          <div class="row g-2 mt-2">
            ${[["name","Show My Name"],["initials","Show My Initials Only"],["anonymous","Remain Completely Anonymous"]].map(([v,l])=>{
              const on = form.identity === v;
              return `<div class="col-md-4"><button class="w-100 text-start p-3 rounded" data-set="identity:${v}" style="border:1px solid ${on?'oklch(0.78 0.13 82 / 0.5)':'oklch(0.78 0.13 82 / 0.1)'};background:${on?'oklch(0.78 0.13 82 / 0.05)':'transparent'};color:var(--foreground)">
                <span class="d-inline-block me-2" style="height:8px;width:8px;border-radius:999px;background:${on?'var(--gold)':'oklch(0.6 0.02 70 / 0.3)'}"></span>
                <span class="font-display">${l}</span>
              </button></div>`;
            }).join("")}
          </div>
        </div>
        ${tog("showPhoto", form.showPhoto, "Profile Photo", "Display Profile Photo")}
        ${tog("showHistory", form.showHistory, "Ownership History", "Display Ownership History")}
        ${tog("membersOnly", form.membersOnly, "Private Members Only", "Visible only to verified members")}
      </div>`;
    else if (step === 5) pane.innerHTML = grid([
      f("Ownership Declaration", ta("ownershipDeclaration", form.ownershipDeclaration, "I declare sole and unencumbered ownership of this asset."), true),
      f("Source of Acquisition", inp("source", form.source, "Acquired from the estate of…"), true),
      f("Supporting Documentation", ta("docs", form.docs, "Certificate numbers, registry references, archival photos."), true),
      f("Digital Signature", inp("signature", form.signature, "Full legal name as signature"), true),
    ]);
    else if (step === 6) {
      const ownerLabel = form.identity === "name" ? "Listed by The Collector" :
                         form.identity === "initials" ? "Listed by A. B." :
                         "Listed by a Private Member";
      pane.innerHTML = `
        <div class="d-flex justify-content-between align-items-center">
          <span class="eyebrow">— Editorial Preview —</span>
          <span class="text-gold rounded-pill px-3 py-1" style="font-size:10px;letter-spacing:.4em;text-transform:uppercase;border:1px solid oklch(0.78 0.13 82 / 0.3);background:oklch(0.78 0.13 82 / 0.05)">✦ Verified by Opulenza Reserve</span>
        </div>
        <h3 class="font-display mt-3" style="font-size:1.75rem">A final glance, before the curator's eyes.</h3>

        <div class="mt-4 position-relative overflow-hidden rounded" style="min-height:360px">
          <img src="${cfg.img}" alt="" class="position-absolute top-0 start-0 w-100 h-100" style="object-fit:cover">
          <div class="position-absolute top-0 start-0 w-100 h-100" style="background:linear-gradient(to top, var(--background), oklch(0.08 0.005 60 / 0.4), transparent)"></div>
          <div class="position-relative p-4 d-flex flex-column justify-content-end" style="min-height:360px">
            <span class="eyebrow">${cfg.name}</span>
            <h4 class="font-display mt-2" style="font-size:2rem">${form.title || "Untitled Acquisition"}</h4>
            <p class="font-serif-lux text-muted-foreground mt-1">${ownerLabel}</p>
          </div>
        </div>

        <div class="row g-4 mt-3">
          <div class="col-md-6">
            ${row("Brand", form.brand || "—")}${row("Model", form.model || "—")}${row("Year", form.year || "—")}${row("Condition", form.condition || "—")}${row("Location", form.location || "—")}
          </div>
          <div class="col-md-6">
            ${row("Reserve", form.reserve || "On request")}${row("Opening Bid", form.opening || "—")}${row("Increment", form.increment || "—")}${row("Auction", (form.startDate||"—")+" → "+(form.endDate||"—"))}${row("Private Offers", form.privateOffer ? "Accepted":"Not accepted")}
          </div>
        </div>

        <div class="glass-gold p-4 mt-4">
          <span class="eyebrow">— Legacy —</span>
          <p class="font-serif-lux mt-2" style="line-height:1.7">${form.legacy || "No legacy story provided."}</p>
        </div>

        <div class="d-flex gap-3 mt-4">
          <button class="btn-ghost flex-fill" data-act="back">← Back</button>
          <button class="btn-luxury flex-fill" onclick="alert('Submitted for curator review.')">Submit for Review</button>
        </div>`;
    }

    // wire inputs
    pane.querySelectorAll("[data-bind]").forEach(el => {
      const k = el.dataset.bind;
      el.addEventListener("input", e => { form[k] = e.target.value; });
    });
    pane.querySelectorAll("[data-set]").forEach(b => b.addEventListener("click", e => {
      const [k,v] = b.dataset.set.split(":");
      form[k] = (v === "true") ? true : (v === "false") ? false : v;
      render();
    }));
    pane.querySelectorAll("[data-toggle]").forEach(b => b.addEventListener("click", e => {
      const k = b.dataset.toggle;
      form[k] = !form[k];
      render();
    }));

    // nav buttons (footer)
    document.getElementById("prevBtn").disabled = step === 0;
    document.getElementById("nextBtn").style.display = step === TRADE_SECTIONS.length - 1 ? "none" : "inline-block";
  }

  document.getElementById("prevBtn").addEventListener("click", () => { if (step>0){step--; render();} });
  document.getElementById("nextBtn").addEventListener("click", () => { if (step<TRADE_SECTIONS.length-1){step++; render();} });

  function f(label, html, full=false) { return `<div class="${full?'col-12':'col-md-6'}"><div class="lux-field"><span class="lbl">${label}</span>${html}</div></div>`; }
  function inp(k, v, ph="") { return `<input data-bind="${k}" value="${v||''}" placeholder="${ph}" />`; }
  function ta(k, v, ph="", rows=4) { return `<textarea data-bind="${k}" rows="${rows}" placeholder="${ph}">${v||''}</textarea>`; }
  function sel(k, v, opts) { return `<select data-bind="${k}">${opts.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join("")}</select>`; }
  function grid(items){ return `<div class="row g-4">${items.join("")}</div>`; }
  function tog(k, on, label, copy){
    return `<div>
      <span class="eyebrow">— ${label} —</span>
      <button class="w-100 text-start p-3 mt-2 rounded" data-toggle="${k}" style="border:1px solid ${on?'oklch(0.78 0.13 82 / 0.4)':'oklch(0.78 0.13 82 / 0.1)'};background:${on?'oklch(0.78 0.13 82 / 0.05)':'transparent'};color:var(--foreground)">
        <span class="d-inline-block me-2" style="height:8px;width:8px;border-radius:999px;background:${on?'var(--gold)':'oklch(0.6 0.02 70 / 0.3)'}"></span>
        <span class="font-display">${copy}</span>
      </button>
    </div>`;
  }
  function row(k,v){ return `<div class="d-flex justify-content-between py-2" style="border-bottom:1px solid oklch(0.78 0.13 82 / 0.08)"><span class="small-k" style="font-size:10px;letter-spacing:.35em;text-transform:uppercase;color:oklch(0.78 0.13 82 / 0.7)">${k}</span><span class="font-serif-lux">${v}</span></div>`; }

  render();
}

/* ---------- Lenis Smooth Scroll ---------- */
(function() {
  function initLenis() {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smoothTargets: true,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Integrate with native hash scroll links for smooth transition
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const hash = this.getAttribute('href');
        if (hash === '#') return;
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, {
            offset: -80, // Offset for navigation bars
            duration: 1.2
          });
        }
      });
    });
  }

  // Load Lenis from CDN dynamically if not present
  if (typeof Lenis === 'undefined') {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/lenis@1.1.13/dist/lenis.min.js';
    script.onload = initLenis;
    document.head.appendChild(script);
  } else {
    initLenis();
  }
})();

