export interface UpworkStep {
  num: string;
  title: string;
  description: string;
}

export const HOW_UPWORK_WORKS_STEPS: UpworkStep[] = [
  {
    num: "01",
    title: "Create Your Profile",
    description:
      "Showcase your skills, experience, services and portfolio so potential clients understand what you can offer.",
  },
  {
    num: "02",
    title: "Find the Right Opportunities",
    description:
      "Search for projects that match your skills, experience and services.",
  },
  {
    num: "03",
    title: "Submit Winning Proposals",
    description:
      "Apply strategically by demonstrating that you understand the client's problem and have a practical way to solve it.",
  },
  {
    num: "04",
    title: "Get Hired and Deliver",
    description:
      "Communicate professionally, agree on project terms and deliver quality work.",
  },
  {
    num: "05",
    title: "Get Paid and Build Your Reputation",
    description:
      "Receive payment through Upwork's payment system, earn client feedback and build a track record that can attract more opportunities.",
  },
];

export const SERVICE_CATEGORIES = [
  {
    title: "Admin & Virtual Support",
    items: ["Email & calendar management", "Data entry & internet research", "Customer support"],
  },
  {
    title: "Creative & Content",
    items: ["Graphic design & video editing", "Writing & copyediting", "Content & social media support"],
  },
  {
    title: "Tech & Digital",
    items: ["Web development", "Data analysis", "Digital marketing & automation"],
  },
  {
    title: "Business Support",
    items: ["Bookkeeping", "Project coordination", "Operations & business support"],
  },
];

export const BEFORE_YOU_REGISTER = [
  "A professional email address you can access regularly.",
  "Your real name and accurate details that match your identity documents.",
  "A clear, recent headshot with good lighting and a simple background.",
  "A short list of services you can confidently deliver (you don't need to offer everything).",
  "Relevant work history, education, certifications, or volunteer experience.",
  "Two or three examples of your work — or a plan to create honest self-initiated sample projects.",
  "A reliable internet connection and phone access for verification prompts.",
];

export interface PlaybookStep {
  step: string;
  phase: "Account Registration" | "Build Your Profile" | "Verify, Connects & Proposals";
  title: string;
  summary: string;
  bullets: string[];
  callout?: string;
}

export const PLAYBOOK_STEPS: PlaybookStep[] = [
  {
    step: "Step 01",
    phase: "Account Registration",
    title: "Visit the official Upwork website",
    summary:
      "Always register directly at upwork.com. Avoid sponsored lookalike pages or links sent by strangers.",
    bullets: [
      "Verify the URL is https://www.upwork.com/ before entering personal details.",
      "Choose the current Sign up / Get started option.",
      "Bookmark Upwork's Help Centre (support.upwork.com) whenever a screen or rule is unclear.",
    ],
  },
  {
    step: "Step 02",
    phase: "Account Registration",
    title: "Choose the Freelancer path",
    summary:
      "If your goal is to offer services, submit proposals, and earn from client projects, select Freelancer — not Client.",
    bullets: [
      "Freelancer: Offer services, pitch suitable projects, and work on contracts.",
      "Client: Hire independent professionals for a business or project.",
      "Never create multiple accounts to get around Upwork's platform rules.",
    ],
  },
  {
    step: "Step 03",
    phase: "Account Registration",
    title: "Complete registration & secure your account",
    summary:
      "Use accurate personal details that match your legal identification so future verification runs smoothly.",
    bullets: [
      "Use a strong, unique password and verify your email address immediately.",
      "Enter your real first and last name — never use someone else's identity.",
      "Complete phone verification with a number you control and enable account security features.",
    ],
  },
  {
    step: "Step 04",
    phase: "Build Your Profile",
    title: "Answer the 3 core client questions",
    summary:
      "A clear, focused profile beats a long list of unrelated skills. Answer three questions fast:",
    bullets: [
      "What do you do? State your main service and the specific tasks you handle.",
      "Who do you help? Describe the type of client, business, or problem you support.",
      "Why you? Show relevant skills, tools, experience, and proof of work.",
    ],
  },
  {
    step: "Step 05",
    phase: "Build Your Profile",
    title: "Choose a focused category and searchable skills",
    summary:
      "Select the category closest to your core service and skills real clients actually search for.",
    bullets: [
      "Prioritize your strongest, most relevant skills rather than adding everything you've heard of.",
      "Make sure your title, overview, portfolio, and skills tell one consistent story.",
      "Example: A Virtual Assistant can list calendar management, email communication, data entry, and internet research.",
    ],
  },
  {
    step: "Step 06",
    phase: "Build Your Profile",
    title: "Write a clear profile title (Service + Speciality)",
    summary:
      "Your title should state the exact service you provide — never 'Hardworking | Looking for a job.'",
    bullets: [
      "Too General: Freelancer | Hardworking | Looking for a job (clients can't tell what you do).",
      "Strong Example: Virtual Assistant | Email, Calendar & Admin Support.",
      "Strong Example: Customer Support Specialist | Email & Live Chat Support.",
    ],
    callout: "Simple Formula: Service + Speciality",
  },
  {
    step: "Step 07",
    phase: "Build Your Profile",
    title: "Write a client-focused overview",
    summary:
      "Lead with the client's need, present your solution, and finish with relevant proof and a clear next step.",
    bullets: [
      "1. Client Need: \"Need help keeping your inbox and schedule organised?\"",
      "2. Your Solution: \"I organise inboxes, calendars, and follow-ups so nothing slips.\"",
      "3. Proof & Next Step: Mention relevant tools or samples and invite the client to discuss their project.",
    ],
    callout: "Write in your own words — never copy another freelancer's bio.",
  },
  {
    step: "Step 08",
    phase: "Build Your Profile",
    title: "Add a professional photo & honest portfolio samples",
    summary:
      "Clients want to see the real person and the quality of work behind your profile.",
    bullets: [
      "Upload a recent, well-lit headshot with a clean background and your face clearly visible.",
      "Add portfolio items matching your target service (e.g., research spreadsheet, content calendar, design mock-up, inbox workflow).",
      "New to freelancing? Create self-initiated sample projects and label them honestly as practice work.",
    ],
  },
  {
    step: "Step 09",
    phase: "Build Your Profile",
    title: "Add employment history & transferable experience",
    summary:
      "You can be new to Upwork without being new to work — frame prior experience around client outcomes.",
    bullets: [
      "Include relevant jobs, internships, volunteering, business experience, or training.",
      "Highlight responsibilities, tools used, and measurable outcomes connected to your service.",
      "Keep organisation names, dates, and qualifications 100% accurate.",
    ],
  },
  {
    step: "Step 10",
    phase: "Verify, Connects & Proposals",
    title: "Complete official identity verification safely",
    summary:
      "Upwork may request ID, photo, video, or phone verification to protect the marketplace.",
    bullets: [
      "Follow only the instructions shown directly inside your official Upwork account.",
      "Use your own valid ID documents and ensure your account details match.",
      "Never pay an unofficial agent to verify your account or send ID documents to strangers.",
    ],
  },
  {
    step: "Step 11",
    phase: "Verify, Connects & Proposals",
    title: "Use Connects wisely & write problem-first proposals",
    summary:
      "Connects are Upwork's tokens for submitting proposals — treat them like an investment, not lottery tickets.",
    bullets: [
      "Read the entire job post and check Connects cost before applying; skip poor-fit listings.",
      "Open with the specific client problem you can solve — never a copy-pasted greeting.",
      "Outline a practical approach, cite relevant tools/samples, and end with one helpful question or next step.",
    ],
  },
];

export const SAFETY_TIPS = [
  "Never create multiple accounts, buy an account, or use another person's identity.",
  "Never submit copied portfolio pieces, fake experience, or misleading credentials.",
  "Never share your password or one-time verification codes with anyone.",
  "Walk away if anyone asks you to pay money, buy gift cards, or transfer funds to get hired.",
  "Always review client history, scope, budget, and contract terms before starting work.",
  "Keep communication and payments on Upwork wherever Upwork's rules require it.",
];

export const ACCOUNT_SETUP_CHECKLIST = [
  "I registered through the official Upwork website (upwork.com).",
  "I selected the Freelancer path.",
  "My name and account details are accurate and match my ID.",
  "I can access my email regularly and secured my account.",
  "My profile photo is clear, recent, and professional.",
  "My profile title explains the exact service I offer (Service + Speciality).",
  "My overview focuses on client needs, solutions, and proof.",
  "My category and skills match my core service.",
  "My employment history and education are accurate.",
  "I have relevant portfolio samples — or a plan to build honest starter projects.",
  "I understand Connects, problem-first proposals, contracts, and payment rules.",
  "I know how to recognise and report suspicious activity or scams.",
];
