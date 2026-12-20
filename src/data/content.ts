export const WHATSAPP_NUMBER = "233507143565";
export const WHATSAPP_DISPLAY = "+233 50 714 3565";
export const LINKEDIN_URL = "https://lnkd.in/p/dRQiHkvj";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface TickerWin {
  name: string;
  win: string;
}

export const TICKER_WINS: TickerWin[] = [
  { name: "Alfredina", win: "Hired on Upwork by 9tomarketing Ltd as Social Media Manager" },
  { name: "Keziah Wanjiku", win: "5 organic proposals → 3 viewed → 3 interviews → 1 hire in 7 days" },
  { name: "Abigail", win: "Started Upwork contract for Operations & Personal Assisting" },
  { name: "Abel", win: "Hired immediately by ConsultBae India Pvt Ltd on Upwork" },
  { name: "Lydia A.", win: "Earned Upwork's verified Rising Talent badge from Ghana" },
  { name: "Kwame A.", win: "First $850 Upwork contract in Week 3 after 4 months of silence" },
  { name: "Samuel K.", win: "Landed $1,200/mo ongoing VA retainer from a UK client" },
  { name: "Emmanuel D.", win: "Raised hourly rate from $10/hr to $28/hr via 1:1 Coaching" },
];

export type ProofCategory = "hires" | "traction" | "mentor";
export type ProofBadgeType = "green" | "gold" | "navy";

export interface ProofReceipt {
  id: string;
  src: string;
  category: ProofCategory;
  badge: string;
  badgeType: ProofBadgeType;
  title: string;
  caption: string;
  position: string;
}

export const PROOF_RECEIPTS: ProofReceipt[] = [
  {
    id: "student-alfredina-hired",
    src: "/assets/proof/student-alfredina-hired.jpg",
    category: "hires",
    badge: "HIRED ON UPWORK",
    badgeType: "green",
    title: "Alfredina — Hired as Social Media Manager",
    caption: "Hired by 9tomarketing Ltd for a Part-Time Social Media Manager position starting immediately.",
    position: "50% 42%",
  },
  {
    id: "student-keziah-stats",
    src: "/assets/proof/student-keziah-stats.jpg",
    category: "hires",
    badge: "5 → 3 → 1 FUNNEL",
    badgeType: "gold",
    title: "Keziah Wanjiku — 60% Interview Rate (100% Organic)",
    caption: "Last 7 days on Upwork: 5 organic proposals sent, 3 viewed, 3 interviews booked, and 1 hire — zero boosted Connects.",
    position: "50% 50%",
  },
  {
    id: "mentor-profile",
    src: "/assets/proof/theophilus-top-rated-profile.jpg",
    category: "mentor",
    badge: "100% JSS · TOP RATED",
    badgeType: "navy",
    title: "Theophilus A. — Verified 100% Job Success",
    caption: "Verified Upwork profile from Ghana with 100% Job Success Score and Top Rated status.",
    position: "50% 48%",
  },
  {
    id: "student-abigail-contract",
    src: "/assets/proof/student-abigail-contract.jpg",
    category: "hires",
    badge: "ACTIVE CONTRACT",
    badgeType: "green",
    title: "Abigail — Operations & Personal Assisting Contract",
    caption: "Official Upwork confirmation: contract started for Operations/Admin for Home Services & Personal Assisting.",
    position: "50% 24%",
  },
  {
    id: "student-abel-hired",
    src: "/assets/proof/student-abel-hired.jpg",
    category: "hires",
    badge: "HIRED ON UPWORK",
    badgeType: "green",
    title: "Abel — Hired by ConsultBae India Pvt Ltd",
    caption: "Hired immediately on Upwork by an international client for a Ghana-based collection project.",
    position: "50% 34%",
  },
  {
    id: "student-lydia-rising-talent",
    src: "/assets/proof/student-lydia-rising-talent.jpg",
    category: "traction",
    badge: "RISING TALENT",
    badgeType: "gold",
    title: "Lydia A. — Earned Upwork Rising Talent Badge",
    caption: "Verified student profile in Ghana awarded Upwork's Rising Talent badge after applying The Remote Circle positioning.",
    position: "50% 50%",
  },
  {
    id: "student-keziah-offer",
    src: "/assets/proof/student-keziah-offer.jpg",
    category: "hires",
    badge: "JOB OFFER",
    badgeType: "green",
    title: "Keziah — Direct Upwork Job Offer Received",
    caption: "\"You got a job offer, Keziah!\" — School Outreach offer landed straight in her inbox.",
    position: "50% 34%",
  },
  {
    id: "mentor-contract-dec",
    src: "/assets/proof/theophilus-contract-dec.jpg",
    category: "mentor",
    badge: "MENTOR CONTRACT",
    badgeType: "navy",
    title: "Theophilus — New Contract Started (Dec 2026)",
    caption: "Proof that the system works right now: fresh Upwork contract started Dec 14, 2026.",
    position: "50% 42%",
  },
  {
    id: "student-abigail-interview",
    src: "/assets/proof/student-abigail-interview.jpg",
    category: "hires",
    badge: "CLIENT INTERVIEW",
    badgeType: "green",
    title: "Abigail Koran Boateng — Live Client Interview Thread",
    caption: "Upwork message thread scheduling the client call that converted into her Operations/Admin contract.",
    position: "50% 50%",
  },
  {
    id: "student-alfredina-offer",
    src: "/assets/proof/student-alfredina-offer.jpg",
    category: "hires",
    badge: "JOB OFFER",
    badgeType: "green",
    title: "Alfredina — Official Upwork Offer Email",
    caption: "Offer received from Burak A. for Part-Time Social Media Manager before accepting and starting.",
    position: "50% 24%",
  },
  {
    id: "mentor-invite",
    src: "/assets/proof/theophilus-job-invitation.jpg",
    category: "mentor",
    badge: "CLIENT INVITE",
    badgeType: "navy",
    title: "Theophilus — Direct Invitation to Apply",
    caption: "Upwork invitation alert: clients reaching out directly for Nonprofit Operations Virtual Assistant.",
    position: "50% 50%",
  },
  {
    id: "mentor-alerts",
    src: "/assets/proof/theophilus-top-applicant-alerts.jpg",
    category: "mentor",
    badge: "TOP APPLICANT",
    badgeType: "navy",
    title: "Theophilus — Ranked Top Applicant Across Jobs",
    caption: "Consistent Top Applicant flags and viewed proposals across operations, QA testing, and market access roles.",
    position: "50% 28%",
  },
  {
    id: "mentor-contract-nov",
    src: "/assets/proof/theophilus-contract-nov.jpg",
    category: "mentor",
    badge: "MENTOR CONTRACT",
    badgeType: "navy",
    title: "Theophilus — New Contract Started (Nov 2026)",
    caption: "Consistent monthly contract flow on Upwork — another active client contract started Nov 12, 2026.",
    position: "50% 48%",
  },
  {
    id: "student-keziah-followup",
    src: "/assets/proof/student-keziah-followup.jpg",
    category: "traction",
    badge: "INTERVIEW FOLLOW-UP",
    badgeType: "gold",
    title: "Keziah Wanjiku — Professional Client Follow-Up",
    caption: "Confident, structured client communication inside Upwork Messages to lock in discovery calls.",
    position: "50% 42%",
  },
  {
    id: "student-eunice-viewed",
    src: "/assets/proof/student-eunice-viewed.jpg",
    category: "traction",
    badge: "PROPOSAL VIEWED",
    badgeType: "gold",
    title: "Eunice — Proposal Opened by Client",
    caption: "\"Keep it up — you're almost there!\" Problem-first opening hook getting noticed by Upwork buyers.",
    position: "50% 44%",
  },
  {
    id: "student-ebube-viewed",
    src: "/assets/proof/student-ebube-viewed.jpg",
    category: "traction",
    badge: "PROPOSAL VIEWED",
    badgeType: "gold",
    title: "Ebube — Proposal Viewed Notification",
    caption: "Breaking past zero-view silence with a focused, client-first proposal structure.",
    position: "50% 46%",
  },
  {
    id: "student-abigail-viewed",
    src: "/assets/proof/student-abigail-viewed.jpg",
    category: "traction",
    badge: "PROPOSAL VIEWED",
    badgeType: "gold",
    title: "Abigail — Proposal Viewed → Contract Pipeline",
    caption: "First step of Abigail's journey from proposal view to client chat to active contract.",
    position: "50% 44%",
  },
  {
    id: "student-iddrisu-viewed",
    src: "/assets/proof/student-iddrisu-viewed.jpg",
    category: "traction",
    badge: "PROPOSAL VIEWED",
    badgeType: "gold",
    title: "Iddrisu — Proposal Viewed by Buyer",
    caption: "Another Remote Circle student getting client eyes on proposals after applying the opening-hook method.",
    position: "50% 44%",
  },
];

export type ProgramFilter = "bootcamp" | "coaching" | "audit" | "course";

export interface StudentWin {
  id: string;
  name: string;
  initials: string;
  avatarClass: string;
  location: string;
  niche: string;
  program: ProgramFilter;
  programLabel: string;
  timeframe: string;
  outcome: string;
  before: string;
  after: string;
  snippet: string;
  fullStory: string;
}

export const STUDENT_WINS: StudentWin[] = [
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
    fullStory: "Before joining The Remote Circle Group Bootcamp, I had burned through over 120 Connects applying to every VA posting I saw. During Week 1 hot-seat reviews, Theophilus helped me narrow my offer to operations support for small e-commerce founders and showed me how to diagnose client briefs in my first two lines. By Week 3, I booked two interviews and closed an $850 contract that turned into ongoing monthly work.",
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
    fullStory: "I thought Upwork was oversaturated because none of my proposals were even being viewed. After booking the Profile & Proposal Audit, I received a clear video teardown showing how my title was too vague and my proposals talked too much about me. I applied the exact rewrites that weekend, sent 6 targeted proposals, got 3 interviews, and signed a $500 monthly content package.",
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
    fullStory: "I already had solid technical skills, yet I kept attracting low-budget clients who micromanaged every dollar. Through private 1:1 coaching with Theophilus, we rebuilt my service positioning, rehearsed my discovery calls, and built a client-vetting checklist. Within 6 weeks I raised my hourly rate from $10/hr to $28/hr and signed two long-term agency retainers.",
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
    fullStory: "I joined the Upwork Starter Course because I wanted to learn at my own pace alongside my 9-to-5. The portfolio checklist helped me build three crisp writing samples tailored to SaaS blogs even before having a client. Using the problem-first cover letter structure, I landed a $600 milestone contract in Week 4 and earned a glowing 5-star review.",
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
    fullStory: "Consistency was my biggest problem before the Bootcamp. Having weekly live check-ins with Theophilus and other driven freelancers forced me to stay sharp, track my proposal reply rates, and refine my approach every single week. In Week 5, a UK consulting founder hired me at $1,200/month.",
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
    fullStory: "I already had strong design work on Behance, but I didn't know how to translate that into Upwork wins. With 1:1 coaching, we restructured my Upwork project catalog, tailored my proposals with quick Loom breakdowns, and prepared for client calls. I closed two contracts in my first month and earned the Rising Talent badge.",
  },
];

export interface QuizQuestion {
  question: string;
  options: { label: string; score: number; tag: ProgramFilter }[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "Where are you right now on your Upwork journey?",
    options: [
      { label: "Brand new — haven't created or finished my profile yet", score: 15, tag: "course" },
      { label: "Profile is live, sending proposals, but getting zero replies", score: 35, tag: "audit" },
      { label: "Landed 1–2 small gigs, but no consistency or clear system", score: 60, tag: "bootcamp" },
      { label: "Experienced skill-wise, ready to land high-paying clients fast", score: 75, tag: "coaching" },
    ],
  },
  {
    question: "What feels like your biggest bottleneck right now?",
    options: [
      { label: "Positioning my profile so clients immediately see my value", score: 10, tag: "audit" },
      { label: "Writing proposals that actually get opened and replied to", score: 15, tag: "bootcamp" },
      { label: "Knowing which jobs to apply for without wasting Connects", score: 15, tag: "course" },
      { label: "Pricing confidently, handling interviews & closing retainers", score: 20, tag: "coaching" },
    ],
  },
  {
    question: "How do you learn and execute best?",
    options: [
      { label: "Self-paced step-by-step videos I can follow on my own schedule", score: 5, tag: "course" },
      { label: "A fast, direct expert teardown telling me exactly what to fix", score: 10, tag: "audit" },
      { label: "Live group sessions, weekly deadlines & peer accountability", score: 15, tag: "bootcamp" },
      { label: "Private 1:1 coaching tailored directly to my niche & proposals", score: 15, tag: "coaching" },
    ],
  },
  {
    question: "How soon do you want to land your next (or first) paying client?",
    options: [
      { label: "As fast as possible — within the next 30 days", score: 10, tag: "coaching" },
      { label: "Within the next 4–8 weeks with structured guidance", score: 10, tag: "bootcamp" },
      { label: "Once I fix my profile & proposal mistakes this week", score: 10, tag: "audit" },
      { label: "Building steadily over the next 2–3 months on the side", score: 5, tag: "course" },
    ],
  },
];

export const QUIZ_RECOMMENDATIONS: Record<
  ProgramFilter,
  { title: string; serviceName: string; diagnosis: string; detail: string }
> = {
  course: {
    title: "Upwork Starter Course (Self-Paced)",
    serviceName: "Self-Paced Course",
    diagnosis: "You need a clear, foundational roadmap before spending Connects randomly.",
    detail: "Start with our step-by-step 'From Profile to Paid Client' video course to build a client-focused Upwork profile, assemble starter proof, and learn the problem-first proposal formula at your own pace.",
  },
  audit: {
    title: "Profile & Proposal Audit",
    serviceName: "Profile & Proposal Audit",
    diagnosis: "Your biggest leak is positioning and proposal messaging — not your core skill.",
    detail: "A targeted 1-on-1 Profile & Proposal Audit will show you line-by-line why clients are scrolling past you and give you exact rewrites to start generating views and replies fast.",
  },
  bootcamp: {
    title: "The Remote Circle Group Bootcamp",
    serviceName: "Group Bootcamp",
    diagnosis: "You have the drive, but you need live feedback, structure, and accountability to stay consistent.",
    detail: "Join Theophilus Akuaku's live Group Bootcamp for weekly profile/proposal hot seats, real-time Q&A, closing frameworks, and a circle of ambitious freelancers executing alongside you.",
  },
  coaching: {
    title: "Private 1:1 Upwork Coaching",
    serviceName: "1:1 Coaching",
    diagnosis: "You're ready to skip trial-and-error and build a high-converting Upwork pipeline quickly.",
    detail: "Private 1:1 Coaching gives you direct weekly calls with Theophilus, custom service packaging, live proposal reviews before you submit, and personalized interview & rate-negotiation prep.",
  },
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "Do I need prior Upwork reviews or freelance experience to join?",
    answer:
      "No. Most of our 500+ students started with zero Upwork reviews and zero freelance clients. We show you how to package your existing professional or learnable skills into a clear service, build compelling starter portfolio pieces, and win that critical first 5-star review.",
  },
  {
    question: "Does The Remote Circle system work from Ghana, Africa, or anywhere globally?",
    answer:
      "Yes. Theophilus built his Top Rated, 100% Job Success Score (JSS) track record and $10,000+ Upwork earnings working globally from Ghana. Clients care about clear communication, problem-solving, and reliability — and our framework trains you to win international USD contracts regardless of where you live.",
  },
  {
    question: "Should I start with the Profile Audit, Self-Paced Course, Group Bootcamp, or 1:1 Coaching?",
    answer:
      "If you already have an Upwork profile and want fast expert fixes, pick the Profile & Proposal Audit. If you want an affordable step-by-step roadmap to study independently, choose the Self-Paced Course. For live guidance and peer accountability, join the Group Bootcamp. For private, customized execution, apply for 1:1 Coaching.",
  },
  {
    question: "How quickly can I land my first paying client on Upwork?",
    answer:
      "Results depend on your skill readiness and consistency in applying the framework. Many committed students start seeing profile views and interview invites within 2–4 weeks of overhauling their positioning and switching to problem-first proposals.",
  },
  {
    question: "What skills or niches work best with your training?",
    answer:
      "The positioning and proposal principles work across all service niches on Upwork — including virtual assistance, operations, writing & copywriting, graphic/UI design, software & web development, digital marketing, bookkeeping, and data analysis.",
  },
];
