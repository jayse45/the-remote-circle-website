/* =========================================================
   The Remote Circle — Interactive Functionality
   ========================================================= */

const TICKER_WINS = [
  { name: "Kwame A.", win: "First $850 Upwork contract in Week 3 after 4 months of silence" },
  { name: "Abena M.", win: "3 interview invites in 7 days after Profile & Proposal Audit" },
  { name: "Samuel K.", win: "Landed $1,200/mo ongoing VA retainer from a UK client" },
  { name: "Chidinma O.", win: "Went from 0% reply rate to 2 paying design clients in 4 weeks" },
  { name: "Daniel T.", win: "Earned Rising Talent badge within 30 days of Bootcamp" },
  { name: "Grace B.", win: "Closed first $600 copywriting project using the Problem-First framework" },
  { name: "Emmanuel D.", win: "Raised hourly rate from $10/hr to $28/hr via 1:1 Coaching" },
  { name: "Yaa S.", win: "Signed her first international client from Accra without prior reviews" }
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
  const buttons = document.querySelectorAll(".filter-btn");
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
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" id="quiz-whatsapp-cta">
            Inquire on WhatsApp (${WHATSAPP_DISPLAY}) &rarr;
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
