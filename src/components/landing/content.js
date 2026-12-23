/* ------------------------------------------------------------------
   Site settings — fill these in when you have them
------------------------------------------------------------------- */

// Paste your Google Form "embed" link here (Send → <> Embed → copy the src URL).
// While empty, the contact page shows the preview form instead.
export const googleFormUrl = "";

// Add your real social links, e.g. [["LinkedIn", "https://linkedin.com/company/..."]]
export const social = [];

// Optional: your one-time price in rupees. When set, the cost chart draws it as a line.
export const ownershipPrice = null;

/* ------------------------------------------------------------------
   Page copy
------------------------------------------------------------------- */

export const navLinks = [
  ["/features", "Features"],
  ["/how-it-works", "How it works"],
  ["/ownership", "Ownership"],
  ["/portfolio", "Portfolio"],
  ["/pricing", "Pricing"],
  // ["/webinar", "Webinar"],
  ["/faq", "FAQ"],
];

export const keywords = [
  "Lead Management",
  "Automation",
  "Follow-ups",
  "Online Payments",
  "EMI",
  "Invoices",
  "WhatsApp",
  "Email",
  "Live Classes",
  "Courses",
  "Reminders",
  "Certificates",
  "AI Chatbot",
  "Instagram",
  "Zoom",
];

// Home page pendulum hero: each swing wipes a question into its answer.
// [question, answer, page it links to, link label]
export const pendulum = [
  ["Enquiries arriving after hours?", "An AI chatbot replies instantly.", "/products/ai-chatbot", "Meet the AI chatbot", "bot"],
  ["Answering the same questions again?", "Instant WhatsApp replies.", "/products/whatsapp", "See WhatsApp automation", "whatsapp"],
  ["Instagram messages getting lost?", "One inbox for every chat.", "/products/instagram", "See Instagram", "instagram"],
  ["Live classes on Zoom?", "Scheduled and reminded for you.", "/products/zoom-classes", "See Zoom classes", "zoom"],
  ["Leads scattered across five apps?", "One lead manager. Yours.", "/products/lead-manager", "See the lead manager", "users"],
  ["Chasing fees every month?", "Reminders on autopilot.", "/features#sell", "See payments & EMI", "card"],
  ["Paying rent for your software?", "Buy it once. Own it.", "/ownership", "How ownership works", "key"],
  ["Unsure where your data lives?", "Your data. Your control.", "/data-security", "Data & security", "shield"],
  ["Want your own branded app?", "Your name on everything.", "/features#brand", "See branding options", "phone"],
];

export const heroBadges = [
  "One-time payment",
  "100% software ownership",
  "Your data stays yours",
];

export const trust = [
  ["card", "One-time payment, no monthly fees"],
  ["key", "100% software ownership"],
  ["shield", "Your data never leaves your control"],
  ["headset", "Dedicated setup and onboarding support"],
];

export const audience = [
  [
    "building",
    "Coaching institutes and tuition centres",
    "Organise admissions, batches and fee collection without jumping between apps.",
  ],
  [
    "book",
    "Educators and course creators",
    "Sell courses, schedule classes, build a community and grow under your own name.",
  ],
  [
    "bolt",
    "Training and skill-development centres",
    "Manage programmes, track progress and issue certificates.",
  ],
  [
    "cap",
    "Colleges and higher-education institutions",
    "Connect admissions and student communication across departments.",
  ],
  [
    "monitor",
    "Ed-tech businesses",
    "Deliver online courses and automate enrolment as you grow.",
  ],
];

// What a buyer should know about ownership (home page "Ownership advantage")
export const ownershipInfo = [
  [
    "key",
    "Licensing",
    "You buy the platform outright — no recurring licence fee. We’ll confirm exactly what is delivered and your usage rights before you buy.",
  ],
  [
    "layers",
    "Hosting",
    "Hosting is arranged for your setup and priced separately. We’ll explain the options and where your data lives.",
  ],
  [
    "bolt",
    "Maintenance & updates",
    "Ask us what updates are included and what optional maintenance plans are available.",
  ],
  [
    "headset",
    "Support",
    "Guided setup and onboarding come with your purchase. Ongoing support terms are confirmed up front.",
  ],
];

// "Software purchase / hosting / ..." — shown with a status badge
export const priceBreakdown = [
  ["Software purchase", "One-time"],
  ["Hosting", "Separate"],
  ["Optional maintenance", "Optional"],
  ["Third-party charges (gateway, WhatsApp, SMS)", "Separate"],
  ["Customisation", "Ask us"],
];

export const problems = [
  [
    "layers",
    "Scattered tools",
    "Leads sit in one app, payments in another, classes in a third.",
  ],
  [
    "clock",
    "Hours lost on admin",
    "Staff lose hours on follow-ups and fee reminders.",
  ],
  [
    "card",
    "Bills that never stop",
    "Monthly subscriptions keep rising and you never own what you pay for.",
  ],
  [
    "lock",
    "Data on someone else’s servers",
    "Student data lives on someone else’s servers.",
  ],
];

export const ownershipPoints = [
  "Full ownership of the software, not a subscription licence",
  "Your brand, your domain, your app, your rules",
  "No one can switch off your platform or change terms on you",
  "Customise features and workflows as your business grows",
  "Freedom to scale without per-student or per-seat penalties",
];

export const dataPoints = [
  "We do not share your data with any third party",
  "We have no ownership claim over your data",
  "You decide who in your team can see what",
];

export const paymentPoints = [
  "One-time purchase",
  "No recurring licence fee",
  "No hidden per-feature charges",
];

export const steps = [
  [
    "inbox",
    "Capture",
    "Every enquiry lands in your lead manager the moment it arrives.",
  ],
  [
    "message",
    "Auto-respond",
    "A welcome message goes out instantly on WhatsApp, Instagram or email — or your AI chatbot replies.",
  ],
  [
    "bell",
    "Follow up",
    "Smart reminders make sure no lead is forgotten.",
  ],
  [
    "calendar",
    "Demo and reminders",
    "Book trial sessions and nudge interested students before they cool off.",
  ],
  [
    "card",
    "Pay your way",
    "Full payment or instalments through secure payment links.",
  ],
  [
    "receipt",
    "Receipts",
    "Invoices are created and sent automatically.",
  ],
  [
    "mail",
    "Stay in touch",
    "Updates, announcements and alerts reach students on their preferred channel.",
  ],
  [
    "book",
    "Start learning",
    "Students get access to their courses right away.",
  ],
];

export const features = [
  [
    "video",
    "Live classes",
    "Teach in real time with everything organised for you.",
    [
      "Plan sessions ahead on a calendar",
      "Automatic reminders before every class",
      "See who attended and how engaged they were",
    ],
  ],
  [
    "monitor",
    "Webinars & workshops",
    "Reach more people and turn attendees into students.",
    [
      "Easy setup and management of events",
      "Interactive sessions with your audience",
      "Automatic reminders to registered attendees",
    ],
  ],
  [
    "calendar",
    "One-to-one sessions",
    "Offer personal guidance without back-and-forth messages.",
    [
      "Students pick available slots themselves",
      "Instant confirmations and reminders",
      "All bookings visible in one calendar",
    ],
  ],
  [
    "book",
    "Recorded courses",
    "Let students learn at any hour, from anywhere.",
    [
      "Upload and arrange video lessons",
      "Structure content into modules and chapters",
      "Students resume where they stopped",
    ],
  ],
  [
    "message",
    "Student community & messaging",
    "Keep learners connected and motivated.",
    [
      "Chat with students directly",
      "Post announcements and updates",
      "Build ongoing engagement beyond the classroom",
    ],
  ],
  [
    "award",
    "Certificates",
    "Reward completion with zero manual effort.",
    [
      "Certificates generated automatically on course completion",
      "Your logo and design on every certificate",
      "Delivered to the student instantly",
    ],
  ],
  [
    "users",
    "Batches & course assignment",
    "Keep large groups organised.",
    [
      "Create and manage multiple batches",
      "Assign students to the right courses",
      "Track progress batch by batch",
    ],
  ],
  [
    "card",
    "Payments & instalments",
    "Make it easy for students to say yes.",
    [
      "Secure online payment links",
      "Flexible EMI and instalment plans",
      "Automatic fee reminders and receipts",
    ],
  ],
  [
    "globe",
    "International students",
    "Teach beyond borders.",
    [
      "Accept students from any country",
      "Support for international payment options",
      "Smooth course access worldwide",
    ],
  ],
  [
    "plug",
    "Integrations",
    "Works with the tools you already like.",
    [
      "Connect popular payment gateways",
      "Link marketing and communication tools",
      "Extend the platform with external apps",
    ],
  ],
  [
    "bot",
    "AI chatbot",
    "Answer enquiries instantly, even when your team is offline.",
    [
      "Replies to common student and parent questions",
      "Captures contact details as new leads",
      "Hands over to your team when a person is needed",
    ],
  ],
  [
    "whatsapp",
    "WhatsApp & Instagram",
    "Talk to students where they already are.",
    [
      "Instant replies and broadcasts on WhatsApp",
      "Bring Instagram messages into your lead manager",
      "Reminders and updates on the channel students prefer",
    ],
  ],
  [
    "zoom",
    "Zoom meetings",
    "Run live classes and meetings on Zoom, organised for you.",
    [
      "Schedule Zoom classes from your calendar",
      "Joining links shared with students automatically",
      "Reminders sent before every session",
    ],
  ],
];

export const brandCards = [
  [
    "phone",
    "Your own mobile app",
    "A branded place for students to learn.",
    [
      "Your logo, colours and name",
      "Students download and learn in your app",
      "Push notifications for classes, offers and news",
    ],
  ],
  [
    "globe",
    "Your own domain",
    "Put the platform on an address students recognise.",
    [
      "Run the platform on your web address",
      "Builds trust and professionalism",
      "Consistent branded experience",
    ],
  ],
  [
    "plug",
    "Add-on for your existing website",
    "Keep your current site and add Coachfyx to it.",
    [
      "Sell courses directly from your current site (for example a WordPress plugin)",
      "Students enrol without leaving your page",
      "Payments and enrolment connect automatically",
    ],
  ],
];

export const automation = [
  [
    "whatsapp",
    "WhatsApp",
    "Instant replies to new enquiries, broadcast offers and announcements, class and fee reminders.",
  ],
  [
    "mail",
    "Email",
    "Campaigns, student notifications, and performance tracking.",
  ],
  [
    "bell",
    "Push notifications",
    "Live alerts for classes, announcements and engagement.",
  ],
  [
    "users",
    "Lead manager (CRM)",
    "Track leads, view your sales pipeline, and see revenue at a glance.",
  ],
  [
    "bolt",
    "Workflow builder",
    "Set rules once and let enquiries move through follow-ups automatically.",
  ],
];

export const students = [
  [
    "grid",
    "Student dashboard",
    "See enrolled courses, upcoming classes, progress and certificates in one place.",
  ],
  [
    "lock",
    "Easy login",
    "Sign in on your branded website or app using email or phone number.",
  ],
  [
    "card",
    "Purchase and access",
    "Pay in full or in instalments and start learning immediately.",
  ],
];

export const admin = [
  "Role-based team access (counsellors, trainers, accountants)",
  "Reports and revenue analytics",
  "Lead source tracking",
  "Fee collection and pending-payment tracking",
  "Student progress and attendance reports",
];

export const segmentCards = [
  [
    "cap",
    "Colleges and universities",
    "Manage admissions, communication and student journeys across departments.",
  ],
  [
    "monitor",
    "Ed-tech companies",
    "Deliver courses, automate enrolments and scale online.",
  ],
  [
    "bolt",
    "Training and skill centres",
    "Run programmes, track progress and issue certificates.",
  ],
  [
    "book",
    "Independent educators and creators",
    "Sell content, build a community and grow your name.",
  ],
];

export const compare = [
  ["Software ownership", "Rented", "Yours completely"],
  ["Pricing", "Recurring, often increasing", "One-time payment"],
  ["Data", "Stored and controlled by the vendor", "Yours alone, never shared"],
  ["Branding", "Limited or paid add-on", "Fully your own"],
  ["Dependence on vendor", "High", "Minimal"],
  ["Long-term cost", "Grows every year", "Fixed and predictable"],
];

export const supportPoints = [
  [
    "headset",
    "Guided setup and onboarding",
    "We help you set up, brand and launch — you’re not left on your own.",
  ],
  [
    "users",
    "Training for your team",
    "Your counsellors, trainers and accountants learn the tools they’ll use.",
  ],
  [
    "message",
    "A real support contact",
    "Reach a person when you need help, not just a help article.",
  ],
  [
    "rocket",
    "Help after launch",
    "Get help with growth and optimisation once you’re up and running.",
  ],
];

export const faqList = [
  [
    "How do I get started?",
    "Book a demo, tell us about your teaching model, and we will guide you through setup, branding and launch.",
  ],
  [
    "Why choose one platform over several tools?",
    "Separate tools cost more, create gaps, and force you to copy data between apps. One system keeps everything connected and cuts manual work.",
  ],
  [
    "Will this really reduce my team’s workload?",
    "Yes. Follow-ups, reminders, receipts and reports run automatically, so your team spends time on students rather than admin.",
  ],
  [
    "How do I manage my course content?",
    "Everything is organised in a single dashboard where you can add lessons, update material and watch progress.",
  ],
  [
    "What support do I get after purchase?",
    "You get dedicated human support from setup through growth. We’ll confirm your exact support terms and what happens when a support plan ends before you buy.",
  ],
  [
    "What does “owning the software” actually mean?",
    "You purchase the platform outright, so you control it, brand it and run it without paying a recurring licence. Before you buy, we’ll explain exactly what is delivered and the hosting setup.",
  ],
  [
    "Who can see my student data?",
    "Only you and the team members you authorise. We do not access, share or use your data.",
  ],
  [
    "Is the one-time payment really the only payment?",
    "The platform cost is one time. Some things may be separate, such as hosting, WhatsApp or SMS charges, payment gateway fees, upgrades or support renewals. We’ll list every optional cost up front so there are no surprises.",
  ],
  [
    "Can I move or back up my data?",
    "Yes. Ask us to show you the export and backup options available for the hosting setup you choose.",
  ],
  [
    "What happens if I stop using your support?",
    "Your software keeps working. We’ll clarify the exact terms for your plan before you buy.",
  ],
];

export const faqGroups = [
  {
    name: "Getting started",
    items: [
      faqList[0],
      faqList[1],
      faqList[2],
      faqList[3],
      [
        "Does Coachfyx have an AI chatbot?",
        "Yes. The AI chatbot answers common enquiries instantly and hands the conversation to your team when needed. We’ll show you how it’s set up in your walkthrough.",
      ],
      [
        "Can I connect WhatsApp and Instagram?",
        "Yes. WhatsApp and Instagram conversations come into the same place as your other enquiries, so your team can reply, follow up and track every lead.",
      ],
      [
        "Can I run live classes on Zoom?",
        "Yes. Schedule Zoom classes from your calendar, share joining links automatically and send reminders. We’ll explain which Zoom plan suits your classes.",
      ],
      [
        "Do I need technical skills?",
        "No. We guide your setup and onboard your team. Day-to-day work happens in a dashboard built for teachers and admin staff.",
      ],
    ],
  },
  {
    name: "Ownership & costs",
    items: [
      faqList[5],
      faqList[7],
      [
        "Can students pay in instalments?",
        "Yes. You can offer flexible EMI and instalment plans, with automatic fee reminders and receipts.",
      ],
      [
        "Can I use my own domain and mobile app?",
        "Yes. Coachfyx runs under your brand — your own domain, your own mobile app, or an add-on for your existing website. We’ll confirm exactly what’s included before you buy.",
      ],
    ],
  },
  {
    name: "Data & support",
    items: [faqList[6], faqList[8], faqList[4], faqList[9]],
  },
];

export const featureGroups = [
  {
    id: "teach",
    eyebrow: "Teach",
    title: "Everything for the classroom",
    text: "Live, recorded or one-to-one — teach the way that suits your students.",
    items: [
      features[0],
      features[1],
      features[2],
      features[3],
      features[5],
      features[6],
    ],
  },
  {
    id: "sell",
    eyebrow: "Enrol & get paid",
    title: "From enquiry to fee received",
    text: "Capture interest, follow up on time and make paying easy.",
    items: [automation[3], features[7], features[8]],
  },
  {
    id: "automate",
    eyebrow: "Automate & connect",
    title: "Let the system do the repetitive work",
    text: "Reach students on the channels they already use.",
    items: [
      automation[0],
      automation[1],
      automation[2],
      automation[4],
      features[4],
    ],
  },
  {
    id: "brand",
    eyebrow: "Brand & connect",
    title: "Your name on everything students see",
    text: "Give students a consistent experience under your institute’s name.",
    items: [...brandCards, features[9]],
  },
];

export const useCases = [
  {
    icon: "building",
    title: "Coaching institutes & tuition centres",
    challenge:
      "Admissions in notebooks, fees in one app and batches in WhatsApp groups.",
    help: [
      "Capture every enquiry in a lead manager with follow-up reminders",
      "Create batches and assign students to the right courses",
      "Send fee reminders and receipts automatically",
    ],
  },
  {
    icon: "book",
    title: "Individual educators & course creators",
    challenge:
      "Selling courses and scheduling classes across several tools you pay for every month.",
    help: [
      "Sell recorded courses and run live classes together",
      "Share payment links, with instalments where available",
      "Teach under your own name, domain and brand",
    ],
  },
  {
    icon: "bolt",
    title: "Training & skill-development centres",
    challenge:
      "Many programmes, many learners, and certificates created by hand.",
    help: [
      "Organise programmes into batches and track progress",
      "Generate certificates with your own logo and design",
      "Review attendance and progress reports",
    ],
  },
  {
    icon: "cap",
    title: "Colleges & higher-education institutions",
    challenge:
      "Enquiries and student messages spread across departments and tools.",
    help: [
      "Bring admissions enquiries into one place",
      "Give counsellors, trainers and accountants the right access",
      "Send announcements and alerts through connected channels",
    ],
  },
  {
    icon: "monitor",
    title: "Ed-tech businesses",
    challenge:
      "Growing enrolments need less manual work, not more spreadsheets.",
    help: [
      "Deliver online courses to students anywhere",
      "Automate enrolment, receipts and course access",
      "Connect popular payment and marketing tools",
    ],
  },
  {
    icon: "users",
    title: "Community & content-led educators",
    challenge:
      "Great content and a loyal audience, but no simple way to turn it into courses.",
    help: [
      "Package your content into structured courses",
      "Run webinars and workshops for your community",
      "Keep learners connected with updates and messages",
    ],
  },
];

export const setupSteps = [
  [
    "calendar",
    "Book a walkthrough",
    "Tell us how you teach. We’ll show you the tools that fit and answer your questions.",
  ],
  [
    "globe",
    "Set up & brand",
    "We help you set up courses, payments and branding — your name, your domain.",
  ],
  [
    "rocket",
    "Launch & grow",
    "We onboard your team, then you open enrolments and start teaching.",
  ],
];

export const benefits = [
  [
    "key",
    "You own the software",
    "Buy the complete platform instead of paying to keep access. Run it under your own brand.",
  ],
  [
    "shield",
    "Your data stays yours",
    "Student records, payments and leads belong to you alone. You decide who on your team can see what.",
  ],
  [
    "card",
    "One upfront cost",
    "Pay once for the platform, with no recurring licence fee. We’ll list any optional costs up front.",
  ],
];

export const priceNotes = {
  included: [
    "The complete Coachfyx platform, bought once",
    "Guided setup and team onboarding",
    "Run under your own brand",
    "Tools for teaching, admissions, payments and communication",
  ],
  clarify: [
    "Exactly what is delivered",
    "Your usage rights and ownership terms",
    "Hosting, backup and data export options",
    "What support continues after launch",
  ],
  extras: [
    "Hosting for your setup",
    "Payment gateway fees",
    "Third-party plans and usage (WhatsApp, SMS, email, Zoom)",
    "Optional support renewals or upgrades",
  ],
};

export const ownershipExplained = {
  buy: [
    "The complete Coachfyx platform — yours to run, brand and grow",
    "The right to run it under your own name, domain and app",
    "Guided setup and onboarding so you can launch with confidence",
  ],
  control: [
    "Who joins your team and what each person can see",
    "Your branding, your courses, your pricing and your rules",
    "When and how you upgrade or customise the platform",
  ],
  separate: [
    "Hosting for your setup, if you choose a hosted option",
    "Third-party charges such as payment gateway fees and WhatsApp or SMS usage",
    "Optional support renewals or upgrades",
  ],
  rentVsOwn: [
    [
      "If you rent",
      "Your costs never end. If you stop paying, you lose access to your platform, your setup and your workflows.",
    ],
    [
      "If you own",
      "You pay once. The software keeps working for you, and no vendor can switch it off or change the terms.",
    ],
  ],
};

export const dataExplained = {
  promises: [
    [
      "eye",
      "We don’t look at it",
      "We do not access, sell, share or analyse your student records, payment details, leads or communication history.",
    ],
    [
      "key",
      "We don’t claim it",
      "We have no ownership claim over your data. It belongs to you alone.",
    ],
    [
      "users",
      "You decide who sees what",
      "Give each team member only the access they need — counsellors, trainers, accountants.",
    ],
  ],
  whatItCovers: [
    "Student records",
    "Payment details",
    "Leads and enquiries",
    "Communication history",
  ],
};

export const products = {
  "lead-filter": {
    icon: "filter",
    name: "Ad lead filter",
    title: "Only genuine enquiries reach your team.",
    text: "When you run Meta ads, junk form fills waste your team’s time. Coachfyx sets them aside, so only real enquiries get a reply and a follow-up.",
    points: [
      ["shield", "Junk set aside", "Fake and incomplete form fills are caught."],
      ["users", "Duplicates handled", "The same person is not chased twice."],
      ["bolt", "Genuine leads first", "Real enquiries get an instant reply."],
      ["target", "Source tracked", "See which ad each lead came from."],
    ],
  },
  "lead-manager": {
    icon: "users",
    name: "Lead manager",
    title: "Never lose an enquiry again.",
    text: "Every enquiry lands in one place, gets an instant reply and a follow-up reminder — so interested students don’t cool off.",
    points: [
      [
        "inbox",
        "Capture every enquiry",
        "Enquiries land in your lead manager the moment they arrive.",
      ],
      [
        "bell",
        "Smart follow-ups",
        "Reminders make sure no lead is forgotten.",
      ],
      [
        "chart",
        "See your pipeline",
        "Track leads, view your sales pipeline, and see revenue at a glance.",
      ],
      [
        "target",
        "Know your best sources",
        "Lead source tracking shows where your students come from.",
      ],
    ],
  },
  "learning-platform": {
    icon: "book",
    name: "Learning platform",
    title: "Teach live, recorded or one-to-one.",
    text: "Run classes, courses and certificates from one branded place that students enjoy using.",
    points: [
      [
        "video",
        "Live classes & webinars",
        "Plan sessions on a calendar and remind students automatically.",
      ],
      [
        "book",
        "Recorded courses",
        "Modules and chapters, with students resuming where they stopped.",
      ],
      [
        "users",
        "Batches",
        "Create batches, assign courses and track progress batch by batch.",
      ],
      [
        "award",
        "Certificates",
        "Generated automatically on completion, with your logo and design.",
      ],
    ],
  },
  whatsapp: {
    icon: "whatsapp",
    name: "WhatsApp",
    title: "Talk to students where they already are.",
    text: "Reply to new enquiries instantly, announce offers and send reminders on a familiar channel.",
    points: [
      [
        "bolt",
        "Instant replies",
        "Reply to new enquiries the moment they arrive.",
      ],
      [
        "message",
        "Broadcasts",
        "Send offers and announcements to the right audience.",
      ],
      [
        "bell",
        "Class reminders",
        "Nudge students before every class starts.",
      ],
      [
        "card",
        "Fee reminders",
        "Automatic reminders help fees arrive on time.",
      ],
    ],
  },
  "ai-chatbot": {
    icon: "bot",
    name: "AI chatbot",
    title: "Answer every enquiry, instantly.",
    text: "An AI chatbot replies to students and parents the moment they message — and passes the conversation to your team when it matters.",
    points: [
      ["bolt", "Instant replies", "Common questions are answered straight away."],
      ["inbox", "Captures leads", "Contact details land in your lead manager."],
      ["users", "Human handoff", "Your team takes over when a person is needed."],
      ["bell", "Works with follow-ups", "Feeds your reminders and workflows."],
    ],
  },
  instagram: {
    icon: "instagram",
    name: "Instagram",
    title: "Turn Instagram chats into admissions.",
    text: "Bring messages from your Instagram account into the same place as every other enquiry.",
    points: [
      ["inbox", "One inbox", "Instagram messages sit alongside WhatsApp and email."],
      ["users", "Lead capture", "New contacts become leads automatically."],
      ["message", "Quick replies", "Reply fast, or let automation answer common questions."],
      ["chart", "Track the source", "See which enquiries came from Instagram."],
    ],
  },
  "zoom-classes": {
    icon: "zoom",
    name: "Zoom classes",
    title: "Live classes on Zoom, organised for you.",
    text: "Run live classes and meetings through Zoom while Coachfyx handles the calendar, joining links and reminders.",
    points: [
      ["calendar", "One calendar", "Plan every class and meeting in one place."],
      ["video", "Joining links shared", "Students get their link automatically."],
      ["bell", "Automatic reminders", "Reminders go out before every session."],
      ["users", "Batches & attendance", "Keep each batch organised and review attendance."],
    ],
  },
  email: {
    icon: "mail",
    name: "Email",
    title: "Campaigns and notifications that get read.",
    text: "Keep students and prospects informed, and see how every message performs.",
    points: [
      [
        "mail",
        "Campaigns",
        "Send updates and offers to your audience.",
      ],
      [
        "bell",
        "Student notifications",
        "Automatic emails for classes, payments and announcements.",
      ],
      [
        "chart",
        "Performance tracking",
        "See how your messages are performing.",
      ],
      [
        "bolt",
        "Works with workflows",
        "Trigger emails as part of your follow-up workflows.",
      ],
    ],
  },
};

export const posts = [
  {
    title: "How to automate fee reminders",
    text: "A simple guide to getting fees in on time without chasing every student.",
  },
  {
    title: "Subscription vs owned software",
    text: "What renting a teaching platform really costs over three to five years.",
  },
];

// Add real testimonials / numbers / logos here. The Proof section only appears
// on the live site once at least one of these has content.
export const proof = {
  testimonials: [], // [{ quote: "...", name: "...", role: "..." }]
  stats: [], // [["120+", "students enrolled"]]
  logos: [], // [{ name: "...", src: "/assets/..." }]
};

export const segments = [
  "Coaching or tuition centre",
  "Independent educator",
  "Training or skill development",
  "College or university",
  "Ed-tech business",
  "Other",
];

// Customers running on Coachfyx. Add an entry and it gets its own card on
// /portfolio and its own detail page at /portfolio/<slug>. Figures are the
// customer’s own, as shown on their website — confirm they are happy for
// them to be quoted, and that each item under `runs` really runs on Coachfyx.
export const portfolio = [
  {
    slug: "ravishing-art-hub",
    name: "Ravishing Art Hub",
    kind: "Resin-art academy",
    cats: ["education", "mobile"],
    url: "https://www.ravishingarthub.com",
    image: "/assets/portfolio/ravishing-art-hub.jpg",
    imageAlt: "The Ravishing Art Hub home page with its headline and free masterclass button",
    summary:
      "A creative academy that teaches resin art and helps students turn the skill into a business. Students learn on the website and in the academy’s own mobile app, and new learners join through a free masterclass.",
    stats: [
      ["54K+", "students taught"],
      ["8K+", "orders completed"],
      ["5.0", "rating on Google Play"],
    ],
    about: [
      "Ravishing Art Hub was founded by Vrajangna Patel, a resin-art business coach. The academy teaches resin art step by step and shows students how to turn the craft into a recognised brand and a steady income.",
      "Its students are mostly beginners and home-based creators, so the platform has to feel simple, friendly and personal — with a mentor always within reach.",
    ],
    challenge: {
      title: "Beautiful art alone doesn’t build a business.",
      text: "Creators know the craft but not what to learn next, what to sell, or how to get steady orders. The academy answers six gaps:",
      gaps: [
        "What to learn next",
        "What products to create",
        "How to build a signature style",
        "How to showcase a portfolio",
        "How to get steady orders",
        "How to turn skill into income",
      ],
    },
    runs: [
      ["phone", "Its own mobile app", "Students learn in an app under the academy’s own name, rated 5.0 on Google Play."],
      ["globe", "Own website and student portal", "A branded website with a sign-in for students, so everything lives on the academy’s own domain."],
      ["video", "Free masterclass sign-ups", "New learners join a free masterclass first, which turns curious visitors into enquiries."],
      ["book", "Courses and memberships", "A structured step-by-step curriculum, with membership levels as students progress."],
      ["users", "A student community", "Students ask questions, share their creations and cheer each other on."],
      ["chart", "Visible progress", "Milestones and challenges let each student see how far they have come."],
    ],
    journey: [
      ["Join the free masterclass", "A visitor signs up for the free training and becomes a lead."],
      ["Learn step by step", "A structured curriculum replaces scattered videos."],
      ["Create and track progress", "Milestones, challenges and a 60-day programme keep students moving."],
      ["Grow with the community", "Memberships and a supportive community carry students forward."],
    ],
    outcomes: [
      "Students learn in the academy’s own branded app",
      "New learners arrive through a free masterclass",
      "One place for courses, community and progress",
      "A personal brand students recognise and trust",
    ],
  },
];

// Filters on /portfolio
export const workFilters = [
  ["all", "All work"],
  ["education", "Education platforms"],
  ["mobile", "Mobile apps"],
  ["crm", "CRM & automation"],
  ["integrations", "Integrations"],
];

// Product experiences shown in the /portfolio gallery next to the customer
// project. These are Coachfyx's own modules, drawn as illustrations (the names
// and numbers inside are examples, not real data).
// visual = a key from components/feature-visual.jsx, or "phone".
export const modules = [
  {
    id: "student-app",
    points: ["Students sign in with their email or phone number", "Courses, live classes and progress on one home screen", "Pay in full or in instalments inside the app", "Your logo, colours and name throughout"],
    steps: [["Sign in", "Email or phone number."], ["Learn", "Courses and progress."], ["Join", "Live classes in one tap."], ["Pay", "Full fee or EMI."]],
    title: "Student app",
    text: "Sign in, learn, join live classes and pay fees from one app that carries your name.",
    cats: ["mobile", "education"],
    visual: "phone",
    href: "/features#student-app",
    tone: "teal",
  },
  {
    id: "lead-manager",
    points: ["Every enquiry lands in one place", "An instant reply and follow-up reminders", "See your pipeline and best sources at a glance"],
    steps: [["Capture", "Enquiries arrive."], ["Reply", "Instantly, automatically."], ["Follow up", "Reminders keep leads warm."], ["Enrol", "Share a payment link."]],
    title: "Lead manager",
    text: "Every enquiry in one pipeline, with instant replies and follow-up reminders.",
    cats: ["crm"],
    visual: "board",
    href: "/products/lead-manager",
    tone: "amber",
  },
  {
    id: "lead-filter",
    points: ["Fake and incomplete form fills are caught", "Repeat enquiries stay out of the way", "Your team only calls people who want to join"],
    steps: [["Connect", "Link your Meta lead forms."], ["Receive", "Ad leads arrive."], ["Filter", "Junk is set aside."], ["Reach out", "Genuine leads get a reply."]],
    title: "Ad lead filter",
    text: "Meta-ad leads are screened so your team only calls genuine enquiries.",
    cats: ["crm", "integrations"],
    visual: "adfilter",
    href: "/products/lead-filter",
    tone: "violet",
  },
  {
    id: "live-classes",
    points: ["Classes and meetings on one calendar", "Joining links shared automatically", "Reminders before every session", "Attendance you can review afterwards"],
    steps: [["Connect", "Link your Zoom account."], ["Schedule", "Add classes."], ["Remind", "Links and reminders go out."], ["Review", "Check attendance."]],
    title: "Live classes on Zoom",
    text: "One calendar for classes, with joining links and reminders sent for you.",
    cats: ["education", "integrations"],
    visual: "zoom",
    href: "/products/zoom-classes",
    tone: "blue",
  },
  {
    id: "chatbot",
    points: ["Common questions answered straight away", "Contact details captured as leads", "Hands over to your team when a person is needed"],
    steps: [["Teach it", "Courses, fees and timings."], ["Connect", "Turn it on for your channels."], ["Reply", "It answers new enquiries."], ["Hand off", "Your team takes over."]],
    title: "AI chatbot",
    text: "Instant answers on WhatsApp and Instagram, with a handoff to your team.",
    cats: ["crm", "integrations"],
    visual: "chatbot",
    href: "/products/ai-chatbot",
    tone: "green",
  },
  {
    id: "fees",
    points: ["Secure online payment links", "Flexible EMI and instalment plans", "Automatic fee reminders and receipts"],
    steps: [["Create", "A payment link or plan."], ["Share", "With the student."], ["Remind", "Reminders go out."], ["Receipt", "Sent automatically."]],
    title: "Fees & EMI",
    text: "Payment links, instalments and reminders that collect fees on time.",
    cats: ["education"],
    visual: "emi",
    href: "/features#sell",
    tone: "orange",
  },
  {
    id: "courses",
    points: ["Lessons grouped into modules and chapters", "Students resume where they stopped", "Certificates with your branding on completion"],
    steps: [["Create", "Courses and lessons."], ["Organise", "Modules and batches."], ["Learn", "Students progress."], ["Certify", "Certificates go out."]],
    title: "Courses & certificates",
    text: "Recorded lessons in modules, with certificates issued on completion.",
    cats: ["education"],
    visual: "modules",
    href: "/products/learning-platform",
    tone: "teal",
  },
];

// who the platform is built for (portfolio page)
export const solutions = [
  ["building", "Coaching & tuition centres", "Admissions, batches and fee collection without jumping between apps."],
  ["cap", "Colleges & institutions", "Connect admissions and student communication across departments."],
  ["bolt", "Training & skill centres", "Manage programmes, track progress and issue certificates."],
  ["rocket", "Creators & ed-tech", "Sell courses, run a community and grow under your own name."],
];
