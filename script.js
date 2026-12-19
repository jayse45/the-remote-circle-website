/* =========================================================
   The Remote Circle — Interactive Functionality
   ========================================================= */

const WHATSAPP_ICON_SVG = `<svg class="wa-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.89 11.89 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.85 9.85 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.91-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>`;

const TICKER_WINS = [
  { name: "Alfredina", win: "Hired on Upwork by 9tomarketing Ltd as Social Media Manager" },
  { name: "Keziah Wanjiku", win: "5 organic proposals → 3 viewed → 3 interviews → 1 hire in 7 days" },
  { name: "Abigail", win: "Started Upwork contract for Operations & Personal Assisting" },
  { name: "Abel", win: "Hired immediately by ConsultBae India Pvt Ltd on Upwork" },
  { name: "Lydia A.", win: "Earned Upwork's verified Rising Talent badge from Ghana" },
  { name: "Kwame A.", win: "First $850 Upwork contract in Week 3 after 4 months of silence" },
  { name: "Samuel K.", win: "Landed $1,200/mo ongoing VA retainer from a UK client" },
  { name: "Emmanuel D.", win: "Raised hourly rate from $10/hr to $28/hr via 1:1 Coaching" }
];

const PROOF_RECEIPTS = [
  {
    id: "student-alfredina-hired",
    src: "./assets/proof/student-alfredina-hired.jpg",
    category: "hires",
    badge: "HIRED ON UPWORK",
    badgeType: "green",
    title: "Alfredina — Hired as Social Media Manager",
    caption: "Hired by 9tomarketing Ltd for a Part-Time Social Media Manager position starting immediately.",
    position: "50% 42%"
  },
  {
    id: "student-keziah-stats",
    src: "./assets/proof/student-keziah-stats.jpg",
    category: "hires",
    badge: "5 → 3 → 1 FUNNEL",
    badgeType: "gold",
    title: "Keziah Wanjiku — 60% Interview Rate (100% Organic)",
    caption: "Last 7 days on Upwork: 5 organic proposals sent, 3 viewed, 3 interviews booked, and 1 hire — zero boosted Connects.",
    position: "50% 50%"
  },
  {
    id: "mentor-profile",
    src: "./assets/proof/theophilus-top-rated-profile.jpg",
    category: "mentor",
    badge: "100% JSS · TOP RATED",
    badgeType: "navy",
    title: "Theophilus A. — Verified 100% Job Success",
    caption: "Verified Upwork profile from Ghana with 100% Job Success Score and Top Rated status.",
    position: "50% 48%"
  },
  {
    id: "student-abigail-contract",
    src: "./assets/proof/student-abigail-contract.jpg",
    category: "hires",
    badge: "ACTIVE CONTRACT",
    badgeType: "green",
    title: "Abigail — Operations & Personal Assisting Contract",
    caption: "Official Upwork confirmation: contract started for Operations/Admin for Home Services & Personal Assisting.",
    position: "50% 24%"
  },
  {
    id: "student-abel-hired",
    src: "./assets/proof/student-abel-hired.jpg",
    category: "hires",
    badge: "HIRED ON UPWORK",
    badgeType: "green",
    title: "Abel — Hired by ConsultBae India Pvt Ltd",
    caption: "Hired immediately on Upwork by an international client for a Ghana-based collection project.",
    position: "50% 34%"
  },
  {
    id: "student-lydia-rising-talent",
    src: "./assets/proof/student-lydia-rising-talent.jpg",
    category: "traction",
    badge: "RISING TALENT",
    badgeType: "gold",
    title: "Lydia A. — Earned Upwork Rising Talent Badge",
    caption: "Verified student profile in Ghana awarded Upwork's Rising Talent badge after applying The Remote Circle positioning.",
    position: "50% 50%"
  },
  {
    id: "student-keziah-offer",
    src: "./assets/proof/student-keziah-offer.jpg",
    category: "hires",
    badge: "JOB OFFER",
    badgeType: "green",
    title: "Keziah — Direct Upwork Job Offer Received",
    caption: "\"You got a job offer, Keziah!\" — School Outreach offer landed straight in her inbox.",
    position: "50% 34%"
  },
  {
    id: "mentor-contract-dec",
    src: "./assets/proof/theophilus-contract-dec.jpg",
    category: "mentor",
    badge: "MENTOR CONTRACT",
    badgeType: "navy",
    title: "Theophilus — New Contract Started (Dec 2026)",
    caption: "Proof that the system works right now: fresh Upwork contract started Dec 14, 2026.",
    position: "50% 42%"
  },
  {
    id: "student-abigail-interview",
    src: "./assets/proof/student-abigail-interview.jpg",
    category: "hires",
    badge: "CLIENT INTERVIEW",
    badgeType: "green",
    title: "Abigail Koran Boateng — Live Client Interview Thread",
    caption: "Upwork message thread scheduling the client call that converted into her Operations/Admin contract.",
    position: "50% 50%"
  },
  {
    id: "student-alfredina-offer",
    src: "./assets/proof/student-alfredina-offer.jpg",
    category: "hires",
    badge: "JOB OFFER",
    badgeType: "green",
    title: "Alfredina — Official Upwork Offer Email",
    caption: "Offer received from Burak A. for Part-Time Social Media Manager before accepting and starting.",
    position: "50% 24%"
  },
  {
    id: "mentor-invite",
    src: "./assets/proof/theophilus-job-invitation.jpg",
    category: "mentor",
    badge: "CLIENT INVITE",
    badgeType: "navy",
    title: "Theophilus — Direct Invitation to Apply",
    caption: "Upwork invitation alert: clients reaching out directly for Nonprofit Operations Virtual Assistant.",
    position: "50% 50%"
  },
  {
    id: "mentor-alerts",
    src: "./assets/proof/theophilus-top-applicant-alerts.jpg",
    category: "mentor",
    badge: "TOP APPLICANT",
    badgeType: "navy",
    title: "Theophilus — Ranked Top Applicant Across Jobs",
    caption: "Consistent Top Applicant flags and viewed proposals across operations, QA testing, and market access roles.",
    position: "50% 28%"
  },
  {
    id: "mentor-contract-nov",
    src: "./assets/proof/theophilus-contract-nov.jpg",
    category: "mentor",
    badge: "MENTOR CONTRACT",
    badgeType: "navy",
    title: "Theophilus — New Contract Started (Nov 2026)",
    caption: "Consistent monthly contract flow on Upwork — another active client contract started Nov 12, 2026.",
    position: "50% 48%"
  },
  {
    id: "student-keziah-followup",
    src: "./assets/proof/student-keziah-followup.jpg",
    category: "traction",
    badge: "INTERVIEW FOLLOW-UP",
    badgeType: "gold",
    title: "Keziah Wanjiku — Professional Client Follow-Up",
    caption: "Confident, structured client communication inside Upwork Messages to lock in discovery calls.",
    position: "50% 42%"
  },
  {
    id: "student-eunice-viewed",
    src: "./assets/proof/student-eunice-viewed.jpg",
    category: "traction",
    badge: "PROPOSAL VIEWED",
    badgeType: "gold",
    title: "Eunice — Proposal Opened by Client",
    caption: "\"Keep it up — you're almost there!\" Problem-first opening hook getting noticed by Upwork buyers.",
    position: "50% 44%"
  },
  {
    id: "student-ebube-viewed",
    src: "./assets/proof/student-ebube-viewed.jpg",
    category: "traction",
    badge: "PROPOSAL VIEWED",
    badgeType: "gold",
    title: "Ebube — Proposal Viewed Notification",
    caption: "Breaking past zero-view silence with a focused, client-first proposal structure.",
    position: "50% 46%"
  },
  {
    id: "student-abigail-viewed",
    src: "./assets/proof/student-abigail-viewed.jpg",
    category: "traction",
    badge: "PROPOSAL VIEWED",
    badgeType: "gold",
    title: "Abigail — Proposal Viewed → Contract Pipeline",
    caption: "First step of Abigail's journey from proposal view to client chat to active contract.",
    position: "50% 44%"
  },
  {
    id: "student-iddrisu-viewed",
    src: "./assets/proof/student-iddrisu-viewed.jpg",
    category: "traction",
    badge: "PROPOSAL VIEWED",
    badgeType: "gold",
    title: "Iddrisu — Proposal Viewed by Buyer",
    caption: "Another Remote Circle student getting client eyes on proposals after applying the opening-hook method.",
    position: "50% 44%"
  }
];

const STUDENT_WINS = [
  {
    id: "win-1",
    name: "Kwame A.",
    initials: "KA",
    avatarClass: "avatar-navy",
    location: "Accra, Ghana",
    niche: "Operations & Virtual Assistant",
    program: "bootcamp",
    programLabel: "Group Bootcamp",
    timeframe: "3 Weeks",
    outcome: "Landed first $850 contract",
    before: "4 months sending generic proposals with 0 replies",
    after: "Repositioned profile + landed $850 client in Week 3",
    snippet: "Theophilus showed me why my profile looked like an old CV. The week I rewrote my opening hook around client outcomes, two buyers messaged me directly.",
    fullStory: "Before joining The Remote Circle Group Bootcamp, I had burned through over 120 Connects applying to every VA posting I saw. During Week 1 hot-seat reviews, Theophilus helped me narrow my offer to operations support for small e-commerce founders and showed me how to diagnose client briefs in my first two lines. By Week 3, I booked two interviews and closed an $850 contract that turned into ongoing monthly work."
  },
  {
    id: "win-2",
    name: "Abena M.",
    initials: "AM",
    avatarClass: "avatar-green",
    location: "Kumasi, Ghana",
    niche: "Social Media & Content Strategist",
    program: "audit",
    programLabel: "Profile Audit",
    timeframe: "10 Days",
    outcome: "3 client interviews in 1 week",
    before: "Profile invisible in search & 0 proposal opens",
    after: "3 interviews & first $500 trial retainer in 10 days",
    snippet: "The line-by-line Profile & Proposal Audit paid for itself in days. I finally understood what global clients actually look for in the first two lines.",
    fullStory: "I thought Upwork was oversaturated because none of my proposals were even being viewed. After booking the Profile & Proposal Audit, I received a clear video teardown showing how my title was too vague and my proposals talked too much about me. I applied the exact rewrites that weekend, sent 6 targeted proposals, got 3 interviews, and signed a $500 monthly content package."
  },
  {
    id: "win-3",
    name: "Emmanuel D.",
    initials: "ED",
    avatarClass: "avatar-gold",
    location: "Lagos, Nigeria",
    niche: "Webflow & WordPress Developer",
    program: "coaching",
    programLabel: "1:1 Coaching",
    timeframe: "6 Weeks",
    outcome: "Doubled rate to $28/hr + 2 retainers",
    before: "Stuck fighting for $50 one-off bug-fix jobs",
    after: "Consistent $28/hr clients & 100% Job Success path",
    snippet: "Working 1:1 with Theophilus changed how I price and run discovery calls. I stopped chasing cheap gigs and started closing serious US & UK founders.",
    fullStory: "I already had solid technical skills, yet I kept attracting low-budget clients who micromanaged every dollar. Through private 1:1 coaching with Theophilus, we rebuilt my service positioning, rehearsed my discovery calls, and built a client-vetting checklist. Within 6 weeks I raised my hourly rate from $10/hr to $28/hr and signed two long-term agency retainers."
  },
  {
    id: "win-4",
    name: "Grace B.",
    initials: "GB",
    avatarClass: "avatar-navy",
    location: "Nairobi, Kenya",
    niche: "B2B Content & Copywriter",
    program: "course",
    programLabel: "Self-Paced Course",
    timeframe: "4 Weeks",
    outcome: "First $600 project with zero reviews",
    before: "Brand-new account with zero Upwork history",
    after: "Built focused samples & closed first $600 client",
    snippet: "The 'Stop Applying for Jobs, Start Solving Problems' module flipped a switch for me. My very fourth targeted proposal turned into a paid hire.",
    fullStory: "I joined the Upwork Starter Course because I wanted to learn at my own pace alongside my 9-to-5. The portfolio checklist helped me build three crisp writing samples tailored to SaaS blogs even before having a client. Using the problem-first cover letter structure, I landed a $600 milestone contract in Week 4 and earned a glowing 5-star review."
  },
  {
    id: "win-5",
    name: "Samuel K.",
    initials: "SK",
    avatarClass: "avatar-green",
    location: "Accra, Ghana",
    niche: "Executive Assistant & CRM Ops",
    program: "bootcamp",
    programLabel: "Group Bootcamp",
    timeframe: "5 Weeks",
    outcome: "$1,200/mo UK retainer client",
    before: "Confused by YouTube tips & inconsistent bidding",
    after: "Structured daily outreach & steady USD income",
    snippet: "The weekly accountability inside The Remote Circle kept me showing up when I would have quit. Having peers and Theophilus review my bids was priceless.",
    fullStory: "Consistency was my biggest problem before the Bootcamp. Having weekly live check-ins with Theophilus and other driven freelancers forced me to stay sharp, track my proposal reply rates, and refine my approach every single week. In Week 5, a UK consulting founder hired me at $1,200/month."
  },
  {
    id: "win-6",
    name: "Chidinma O.",
    initials: "CO",
    avatarClass: "avatar-gold",
    location: "Abuja, Nigeria",
    niche: "UI/UX & Brand Designer",
    program: "coaching",
    programLabel: "1:1 Coaching",
    timeframe: "4 Weeks",
    outcome: "2 international clients in 30 days",
    before: "Great portfolio, zero traction on Upwork",
    after: "2 paid design contracts + Rising Talent badge",
    snippet: "Theophilus didn't give generic theory — he reviewed my actual live proposals before I sent them and coached me right before my first Zoom call.",
    fullStory: "I already had strong design work on Behance, but I didn't know how to translate that into Upwork wins. With 1:1 coaching, we restructured my Upwork project catalog, tailored my proposals with quick Loom breakdowns, and prepared for client calls. I closed two contracts in my first month and earned the Rising Talent badge."
  }
];

const QUIZ_QUESTIONS = [
  {
    question: "Where are you right now on your Upwork journey?",
    options: [
      { label: "Brand new — haven't created or finished my profile yet", score: 15, tag: "course" },
      { label: "Profile is live, sending proposals, but getting zero replies", score: 35, tag: "audit" },
      { label: "Landed 1–2 small gigs, but no consistency or clear system", score: 60, tag: "bootcamp" },
      { label: "Experienced skill-wise, ready to land high-paying clients fast", score: 75, tag: "coaching" }
    ]
  },
  {
    question: "What feels like your biggest bottleneck right now?",
    options: [
      { label: "Positioning my profile so clients immediately see my value", score: 10, tag: "audit" },
      { label: "Writing proposals that actually get opened and replied to", score: 15, tag: "bootcamp" },
      { label: "Knowing which jobs to apply for without wasting Connects", score: 15, tag: "course" },
      { label: "Pricing confidently, handling interviews & closing retainers", score: 20, tag: "coaching" }
    ]
  },
  {
    question: "How do you learn and execute best?",
    options: [
      { label: "Self-paced step-by-step videos I can follow on my own schedule", score: 5, tag: "course" },
      { label: "A fast, direct expert teardown telling me exactly what to fix", score: 10, tag: "audit" },
      { label: "Live group sessions, weekly deadlines & peer accountability", score: 15, tag: "bootcamp" },
      { label: "Private 1:1 coaching tailored directly to my niche & proposals", score: 15, tag: "coaching" }
    ]
  },
  {
    question: "How soon do you want to land your next (or first) paying client?",
    options: [
      { label: "As fast as possible — within the next 30 days", score: 10, tag: "coaching" },
      { label: "Within the next 4–8 weeks with structured guidance", score: 10, tag: "bootcamp" },
      { label: "Once I fix my profile & proposal mistakes this week", score: 10, tag: "audit" },
      { label: "Building steadily over the next 2–3 months on the side", score: 5, tag: "course" }
    ]
  }
];

const QUIZ_RECOMMENDATIONS = {
  course: {
    title: "Upwork Starter Course (Self-Paced)",
    serviceName: "Self-Paced Course",
    diagnosis: "You need a clear, foundational roadmap before spending Connects randomly.",
    detail: "Start with our step-by-step 'From Profile to Paid Client' video course to build a client-focused Upwork profile, assemble starter proof, and learn the problem-first proposal formula at your own pace."
  },
  audit: {
    title: "Profile & Proposal Audit",
    serviceName: "Profile & Proposal Audit",
    diagnosis: "Your biggest leak is positioning and proposal messaging — not your core skill.",
    detail: "A targeted 1-on-1 Profile & Proposal Audit will show you line-by-line why clients are scrolling past you and give you exact rewrites to start generating views and replies fast."
  },
  bootcamp: {
    title: "The Remote Circle Group Bootcamp",
    serviceName: "Group Bootcamp",
    diagnosis: "You have the drive, but you need live feedback, structure, and accountability to stay consistent.",
    detail: "Join Theophilus Akuaku's live Group Bootcamp for weekly profile/proposal hot seats, real-time Q&A, closing frameworks, and a circle of ambitious freelancers executing alongside you."
  },
  coaching: {
    title: "Private 1:1 Upwork Coaching",
    serviceName: "1:1 Coaching",
    diagnosis: "You're ready to skip trial-and-error and build a high-converting Upwork pipeline quickly.",
    detail: "Private 1:1 Coaching gives you direct weekly calls with Theophilus, custom service packaging, live proposal reviews before you submit, and personalized interview & rate-negotiation prep."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  renderTicker();
  renderWins("all");
  initFilters();
  initProofGallery();
  initHeaderEffects();
  initModals();
  initQuiz();
  initFaq();
  initNewsletter();
});

/* ---- Live Ticker ---- */
function renderTicker() {
  const track = document.getElementById("ticker-track");
  if (!track) return;
  const items = [...TICKER_WINS, ...TICKER_WINS];
  track.innerHTML = items.map(item => `
    <span class="ticker-item">
      <span class="ticker-name">${item.name}</span>
      <span>${item.win}</span>
      <span class="ticker-sep">&bull;</span>
    </span>
  `).join("");
}

/* ---- Filterable Student Wins Wall ---- */
function renderWins(filter) {
  const grid = document.getElementById("wins-grid");
  if (!grid) return;

  const filtered = filter === "all"
    ? STUDENT_WINS
    : STUDENT_WINS.filter(w => w.program === filter);

  grid.innerHTML = filtered.map(win => `
    <article class="win-card" tabindex="0" role="button" data-story-id="${win.id}" aria-label="Read ${win.name}'s story">
      <div class="win-card-top">
        <span class="win-program-pill">${win.programLabel}</span>
        <span class="win-timeframe">${win.timeframe}</span>
      </div>
      <div class="win-outcome">${win.outcome}</div>
      <div class="win-before-after">
        <div class="ba-before"><strong>Before:</strong> ${win.before}</div>
        <div class="ba-after"><strong>After:</strong> ${win.after}</div>
      </div>
      <p class="win-snippet">&ldquo;${win.snippet}&rdquo;</p>
      <div class="win-card-footer">
        <span class="win-student">${win.name} &middot; ${win.location}</span>
        <span class="win-expand">Read Story &rarr;</span>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".win-card").forEach(card => {
    const openStory = () => openStoryModal(card.dataset.storyId);
    card.addEventListener("click", openStory);
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openStory();
      }
    });
  });
}

function initFilters() {
  const buttons = document.querySelectorAll("#wins .filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderWins(btn.dataset.filter);
    });
  });
}

/* ---- Verified Upwork Proof Gallery & Lightbox ---- */
function initProofGallery() {
  const grid = document.getElementById("proof-grid");
  const filterBtns = document.querySelectorAll(".proof-filter-btn");
  const toggleBtn = document.getElementById("proof-toggle-btn");
  const actionsBar = document.getElementById("proof-actions-bar");

  const lightbox = document.getElementById("proof-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbBadge = document.getElementById("lightbox-badge");
  const lbTitle = document.getElementById("lightbox-title");
  const lbDesc = document.getElementById("lightbox-desc");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  if (!grid || !lightbox) return;

  const INITIAL_VISIBLE = 9;
  let currentFilter = "all";
  let showAll = false;
  let activeLightboxList = PROOF_RECEIPTS;
  let activeLightboxIndex = 0;

  function getFilteredReceipts() {
    if (currentFilter === "all") return PROOF_RECEIPTS;
    return PROOF_RECEIPTS.filter(item => item.category === currentFilter);
  }

  function renderProofGrid() {
    const allFiltered = getFilteredReceipts();
    const shouldTruncate = currentFilter === "all" && !showAll && allFiltered.length > INITIAL_VISIBLE;
    const visible = shouldTruncate ? allFiltered.slice(0, INITIAL_VISIBLE) : allFiltered;

    grid.innerHTML = visible.map(item => `
      <article class="proof-card" tabindex="0" role="button" data-proof-id="${item.id}" aria-label="Inspect full screenshot: ${escapeHtml(item.title)}">
        <div class="proof-thumb-wrap">
          <img
            src="${item.src}"
            alt="${escapeHtml(item.title)}"
            class="proof-thumb"
            style="object-position: ${item.position || '50% 40%'};"
            loading="lazy"
          />
          <span class="proof-zoom-chip">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M9 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm4.5-1.5L17 17M9 6.5v5M6.5 9h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Inspect Full
          </span>
        </div>
        <div class="proof-card-body">
          <span class="proof-badge proof-badge-${item.badgeType}">${item.badge}</span>
          <h3 class="proof-card-title">${escapeHtml(item.title)}</h3>
          <p class="proof-card-caption">${escapeHtml(item.caption)}</p>
        </div>
      </article>
    `).join("");

    if (actionsBar && toggleBtn) {
      if (currentFilter === "all" && allFiltered.length > INITIAL_VISIBLE) {
        actionsBar.hidden = false;
        toggleBtn.innerHTML = showAll
          ? "Show Fewer Screenshots &uarr;"
          : `Show All ${allFiltered.length} Verified Screenshots &darr;`;
      } else {
        actionsBar.hidden = true;
      }
    }

    grid.querySelectorAll(".proof-card").forEach(card => {
      const open = () => openLightboxById(card.dataset.proofId, getFilteredReceipts());
      card.addEventListener("click", open);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderLightboxSlide() {
    const item = activeLightboxList[activeLightboxIndex];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbBadge.textContent = item.badge;
    lbBadge.className = `proof-badge proof-badge-${item.badgeType}`;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.caption;
    lbCounter.textContent = `${activeLightboxIndex + 1} / ${activeLightboxList.length}`;
  }

  function openLightboxById(id, list = PROOF_RECEIPTS) {
    const idx = list.findIndex(item => item.id === id);
    activeLightboxList = idx >= 0 ? list : PROOF_RECEIPTS;
    activeLightboxIndex = idx >= 0 ? idx : Math.max(0, PROOF_RECEIPTS.findIndex(item => item.id === id));
    renderLightboxSlide();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!activeLightboxList.length) return;
    activeLightboxIndex = (activeLightboxIndex + delta + activeLightboxList.length) % activeLightboxList.length;
    renderLightboxSlide();
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      currentFilter = btn.dataset.proofFilter;
      showAll = currentFilter !== "all";
      renderProofGrid();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      showAll = !showAll;
      renderProofGrid();
    });
  }

  document.addEventListener("click", e => {
    const trigger = e.target.closest("[data-open-proof]");
    if (trigger) {
      e.preventDefault();
      openLightboxById(trigger.dataset.openProof, PROOF_RECEIPTS);
    }
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => stepLightbox(-1));
  lbNext.addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", e => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  renderProofGrid();
}

/* ---- Sticky Header & Mobile Drawer ---- */
function initHeaderEffects() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-nav");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 12) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }, { passive: true });

  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      toggle.setAttribute("aria-expanded", String(!isOpen));
    });

    drawer.querySelectorAll("a, button").forEach(el => {
      el.addEventListener("click", () => {
        drawer.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
}

/* ---- Application & Story Modals ---- */
function initModals() {
  const applyModal = document.getElementById("apply-modal");
  const modalClose = document.getElementById("modal-close");
  const modalDone = document.getElementById("modal-done-btn");
  const modalTitle = document.getElementById("modal-title");
  const programSelect = document.getElementById("applicant-program");
  const form = document.getElementById("enrollment-form");
  const formView = document.getElementById("modal-form-view");
  const successView = document.getElementById("modal-success-view");
  const successMsg = document.getElementById("modal-success-message");

  function openApplyModal(serviceName) {
    formView.hidden = false;
    successView.hidden = true;
    form.reset();
    if (serviceName && programSelect) {
      programSelect.value = serviceName;
    }
    modalTitle.textContent = serviceName === "General Inquiry"
      ? "Ask The Remote Circle Team"
      : `Apply for ${serviceName}`;
    applyModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeApplyModal() {
    applyModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.addEventListener("click", e => {
    const trigger = e.target.closest("[data-open-modal]");
    if (trigger) {
      e.preventDefault();
      openApplyModal(trigger.dataset.openModal);
    }
  });

  modalClose.addEventListener("click", closeApplyModal);
  modalDone.addEventListener("click", closeApplyModal);
  applyModal.addEventListener("click", e => {
    if (e.target === applyModal) closeApplyModal();
  });

  const WHATSAPP_NUMBER = "233507143565";
  const WHATSAPP_DISPLAY = "+233 50 714 3565";

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("applicant-name").value.trim();
    const program = programSelect.value;
    const email = document.getElementById("applicant-email").value.trim();
    const niche = document.getElementById("applicant-niche").value.trim();
    const goal = document.getElementById("applicant-goal").value.trim();

    const waMessage = `Hi Theophilus! My name is ${name} (${email}). I'm inquiring about *${program}* at The Remote Circle.\n\nMy skill/niche: ${niche}\nMy current Upwork challenge: ${goal}`;
    const waLink = document.getElementById("modal-whatsapp-link");
    if (waLink) {
      waLink.href = buildWhatsAppUrl(waMessage);
    }

    successMsg.innerHTML = `Thanks, <strong>${escapeHtml(name)}</strong>! Your inquiry for <strong>${escapeHtml(program)}</strong> is ready. Tap below to send it directly to Theophilus on WhatsApp (<strong>${WHATSAPP_DISPLAY}</strong>) for the fastest response.`;
    formView.hidden = true;
    successView.hidden = false;
  });

  // Story modal
  const storyModal = document.getElementById("story-modal");
  const storyClose = document.getElementById("story-modal-close");
  storyClose.addEventListener("click", () => {
    storyModal.hidden = true;
    document.body.style.overflow = "";
  });
  storyModal.addEventListener("click", e => {
    if (e.target === storyModal) {
      storyModal.hidden = true;
      document.body.style.overflow = "";
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!applyModal.hidden) closeApplyModal();
      if (!storyModal.hidden) {
        storyModal.hidden = true;
        document.body.style.overflow = "";
      }
    }
  });
}

function openStoryModal(id) {
  const win = STUDENT_WINS.find(w => w.id === id);
  if (!win) return;
  const storyModal = document.getElementById("story-modal");
  const content = document.getElementById("story-modal-content");

  content.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
      <div class="avatar-circle ${win.avatarClass}">${win.initials}</div>
      <div>
        <div class="author-name">${win.name} <span class="author-loc">&middot; ${win.location}</span></div>
        <div class="author-meta">${win.niche} &middot; ${win.programLabel}</div>
      </div>
    </div>
    <h3 id="story-modal-title" style="font-size:1.35rem;margin-bottom:14px;">${win.outcome} (${win.timeframe})</h3>
    <div class="win-before-after" style="margin-bottom:16px;">
      <div class="ba-before"><strong>Before:</strong> ${win.before}</div>
      <div class="ba-after"><strong>After:</strong> ${win.after}</div>
    </div>
    <p style="font-size:0.96rem;color:var(--ink-body);margin-bottom:22px;line-height:1.7;">${win.fullStory}</p>
    <button type="button" class="btn btn-primary btn-block" data-open-modal="${win.programLabel === 'Profile Audit' ? 'Profile & Proposal Audit' : win.programLabel}">
      Explore ${win.programLabel} &rarr;
    </button>
  `;

  storyModal.hidden = false;
  document.body.style.overflow = "hidden";
}

/* ---- Interactive 2-Minute Upwork Readiness Quiz ---- */
function initQuiz() {
  const WHATSAPP_NUMBER = "233507143565";
  const WHATSAPP_DISPLAY = "+233 50 714 3565";
  let step = 0;
  let totalScore = 0;
  const tagCounts = { course: 0, audit: 0, bootcamp: 0, coaching: 0 };

  const stepLabel = document.getElementById("quiz-step-label");
  const progressFill = document.getElementById("quiz-progress-fill");
  const quizBody = document.getElementById("quiz-body");

  function renderStep() {
    if (step >= QUIZ_QUESTIONS.length) {
      renderResult();
      return;
    }

    const q = QUIZ_QUESTIONS[step];
    stepLabel.textContent = `Question ${step + 1} of ${QUIZ_QUESTIONS.length}`;
    progressFill.style.width = `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%`;

    quizBody.innerHTML = `
      <h3 class="quiz-question-title">${q.question}</h3>
      <div class="quiz-options">
        ${q.options.map((opt, idx) => `
          <button type="button" class="quiz-option-btn" data-opt-idx="${idx}">
            ${opt.label}
          </button>
        `).join("")}
      </div>
    `;

    quizBody.querySelectorAll(".quiz-option-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const chosen = q.options[Number(btn.dataset.optIdx)];
        totalScore += chosen.score;
        tagCounts[chosen.tag] = (tagCounts[chosen.tag] || 0) + 1;
        step += 1;
        renderStep();
      });
    });
  }

  function renderResult() {
    const clampedScore = Math.min(96, Math.max(28, totalScore));
    const bestTag = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a])[0];
    const rec = QUIZ_RECOMMENDATIONS[bestTag];
    const waText = `Hi Theophilus! I just completed The Remote Circle Upwork Readiness Quiz.\n\nReadiness Score: ${clampedScore}%\nRecommended Program: ${rec.title}\n\nI'd like to make an inquiry and learn how to get started.`;
    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

    stepLabel.textContent = "Your Readiness Diagnosis";
    progressFill.style.width = "100%";

    quizBody.innerHTML = `
      <div class="quiz-result-box">
        <div class="quiz-score-banner">
          <div>
            <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--gold-500);font-weight:700;letter-spacing:0.08em;">UPWORK READINESS SCORE</div>
            <div style="font-size:1rem;margin-top:4px;color:rgba(255,255,255,0.9);">${rec.diagnosis}</div>
          </div>
          <div class="quiz-score-num">${clampedScore}%</div>
        </div>

        <div class="quiz-rec-card">
          <div style="font-family:var(--font-mono);font-size:0.72rem;font-weight:700;color:var(--green-600);margin-bottom:4px;">RECOMMENDED NEXT STEP</div>
          <h4>${rec.title}</h4>
          <p style="font-size:0.94rem;color:var(--ink-body);">${rec.detail}</p>
        </div>

        <div class="quiz-result-actions">
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-whatsapp" id="quiz-whatsapp-cta">
            ${WHATSAPP_ICON_SVG}
            <span>Inquire on WhatsApp (${WHATSAPP_DISPLAY}) &rarr;</span>
          </a>
          <button type="button" class="btn btn-secondary" id="quiz-restart-btn">
            Retake Quiz
          </button>
        </div>
        <p style="font-size:0.84rem;color:var(--ink-muted);">
          Clicking opens WhatsApp with your quiz score and recommended program pre-filled so you can inquire directly at <strong>${WHATSAPP_DISPLAY}</strong>.
        </p>
      </div>
    `;

    document.getElementById("quiz-restart-btn").addEventListener("click", () => {
      step = 0;
      totalScore = 0;
      Object.keys(tagCounts).forEach(k => (tagCounts[k] = 0));
      renderStep();
    });
  }

  renderStep();
}

/* ---- FAQ Accordion ---- */
function initFaq() {
  const triggers = document.querySelectorAll(".faq-trigger");
  triggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      triggers.forEach(t => {
        t.setAttribute("aria-expanded", "false");
        t.nextElementSibling.classList.remove("open");
      });
      if (!expanded) {
        trigger.setAttribute("aria-expanded", "true");
        trigger.nextElementSibling.classList.add("open");
      }
    });
  });
}

/* ---- Newsletter Form ---- */
function initNewsletter() {
  const form = document.getElementById("newsletter-form");
  const feedback = document.getElementById("newsletter-feedback");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletter-email");
    feedback.textContent = `Subscribed ${emailInput.value.trim()} — watch your inbox for weekly Upwork insights!`;
    emailInput.value = "";
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}
