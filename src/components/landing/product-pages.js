/* ------------------------------------------------------------------
   Product pages and the Features menu.
   Each product page = a hero, one section per feature (with its own
   picture), four launch steps, who it suits, and a few questions.
   `visual` picks an illustration from components/feature-visual.jsx.
   The numbers inside the illustrations are examples, not real data.
------------------------------------------------------------------- */

// Every item: [icon, title, one-line text, link]. The link ends in the
// section id on that product page, so the menu jumps straight to it.
export const featureMenu = [
  {
    id: "grow",
    title: "Capture & convert",
    tone: "teal",
    items: [
      ["users", "Lead manager", "Every enquiry in one place.", "/products/lead-manager#capture"],
      ["filter", "Ad lead filter", "Only genuine enquiries.", "/products/lead-filter#screen"],
      ["bell", "Smart follow-ups", "No lead is ever forgotten.", "/products/lead-manager#followups"],
      ["chart", "Sales pipeline", "See leads move to enrolled.", "/products/lead-manager#pipeline"],
      ["card", "Payments & EMI", "Fees that collect themselves.", "/features#sell"],
    ],
  },
  {
    id: "teach",
    title: "Teach",
    tone: "amber",
    items: [
      ["calendar", "Live classes & webinars", "Plan sessions, remind students.", "/products/learning-platform#live"],
      ["book", "Recorded courses", "Modules and chapters.", "/products/learning-platform#courses"],
      ["layers", "Batches & progress", "Organise every group.", "/products/learning-platform#batches"],
      ["award", "Certificates", "Issued on completion.", "/products/learning-platform#certificates"],
    ],
  },
  {
    id: "talk",
    title: "Chat & automate",
    tone: "violet",
    items: [
      ["bot", "AI chatbot", "Instant answers, day and night.", "/products/ai-chatbot#answers"],
      ["whatsapp", "WhatsApp", "Replies, broadcasts, reminders.", "/products/whatsapp#replies"],
      ["instagram", "Instagram", "Chats become admissions.", "/products/instagram#inbox"],
      ["mail", "Email campaigns", "Updates that get read.", "/products/email#campaigns"],
    ],
  },
  {
    id: "meet",
    title: "Meet & own",
    tone: "blue",
    items: [
      ["zoom", "Zoom classes", "Calendar, links, reminders.", "/products/zoom-classes#calendar"],
      ["phone", "Your own app", "Your logo, your colours.", "/ownership"],
      ["globe", "Your own domain", "A site that is truly yours.", "/ownership"],
    ],
  },
];

const mini = (q, a) => [q, a];

export const productPages = {
  "lead-manager": {
    hero: "board",
    sections: [
      {
        id: "capture",
        icon: "inbox",
        label: "Capture",
        title: "Every enquiry, in one place.",
        text: "Enquiries land in your lead manager the moment they arrive, with the person’s details and the conversation so far.",
        points: [
          "New enquiries appear instantly",
          "Each lead keeps its details and history",
          "See which source each lead came from",
        ],
        visual: "profile",
      },
      {
        id: "followups",
        icon: "bell",
        label: "Follow-ups",
        title: "Follow-ups that never slip.",
        text: "Set a reminder once and your team sees exactly who to contact today. Interested students don’t cool off.",
        points: [
          "Reminders for every lead",
          "An instant first reply, automatically",
          "A clear list of what is due today",
        ],
        visual: "followups",
      },
      {
        id: "pipeline",
        icon: "chart",
        label: "Pipeline",
        title: "See your pipeline at a glance.",
        text: "Watch leads move from new enquiry to enrolled, and see which sources bring in your best students.",
        points: [
          "Leads grouped by stage",
          "Revenue visible at a glance",
          "Know your best-performing sources",
        ],
        visual: "board",
      },
    ],
    steps: [
      ["Capture", "Enquiries arrive from your website and messages."],
      ["Reply", "An instant first reply goes out automatically."],
      ["Follow up", "Reminders keep every lead moving."],
      ["Enrol", "Share a payment link and welcome the student."],
    ],
    cases: ["Coaching centres", "Independent educators", "Training institutes", "Colleges", "Ed-tech teams"],
    faq: [
      mini("Where do my leads come from?", "Enquiries from your website and your connected messaging channels land in one place, and each lead shows its source."),
      mini("Can my whole team use it?", "Yes. Your team works from the same lead list, so everyone sees the same follow-ups."),
      mini("Does it send replies for me?", "It can send an instant first reply and remind your team to follow up, so no enquiry waits."),
    ],
  },

  "lead-filter": {
    hero: "adfilter",
    sections: [
      {
        id: "screen",
        icon: "filter",
        label: "Screening",
        title: "Every ad lead gets checked.",
        text: "As leads arrive from your Meta ads, Coachfyx checks each one. Fake, incomplete and repeated form fills are caught before they reach your team.",
        points: [
          "Fake and incomplete form fills are caught",
          "Repeat enquiries are kept out of the way",
          "Genuine enquiries move straight on",
        ],
        visual: "adfilter",
      },
      {
        id: "cleanup",
        icon: "shield",
        label: "Clean list",
        title: "Junk set aside, never mixed in.",
        text: "Your lead manager shows real enquiries only, so your team spends its day talking to people who actually want to join.",
        points: [
          "Your team sees real enquiries only",
          "Set-aside leads are kept separately",
          "Less time wasted on wrong numbers",
        ],
        visual: "adfunnel",
      },
      {
        id: "reach",
        icon: "bolt",
        label: "Reach out",
        title: "Reach genuine students faster.",
        text: "The moment a genuine enquiry is confirmed, the instant reply goes out and the follow-up reminders begin.",
        points: [
          "An instant reply to genuine leads",
          "Follow-up reminders start straight away",
          "Every lead shows which ad it came from",
        ],
        visual: "wa-chat",
      },
    ],
    steps: [
      ["Connect", "Link your Meta lead forms."],
      ["Receive", "Ad leads arrive in Coachfyx."],
      ["Filter", "Junk is set aside automatically."],
      ["Reach out", "Genuine leads get a reply and a follow-up."],
    ],
    cases: ["Meta ad campaigns", "Admission seasons", "Webinar sign-ups", "Course launches"],
    faq: [
      mini("What counts as a junk lead?", "Typical examples are made-up or incomplete contact details and the same person submitting a form again and again."),
      mini("Do I lose the leads that are filtered?", "No. They are set aside in their own list rather than mixed in with real enquiries."),
      mini("Does it work with my existing lead manager?", "Yes. Genuine leads flow into your lead manager, where replies and follow-ups take over."),
    ],
  },

  "learning-platform": {
    hero: "calendar",
    sections: [
      {
        id: "live",
        icon: "calendar",
        label: "Live classes",
        title: "Live classes and webinars, planned.",
        text: "Put sessions on a calendar, remind students automatically and see who turned up.",
        points: [
          "Plan sessions ahead",
          "Automatic reminders before every class",
          "Attendance you can review later",
        ],
        visual: "calendar",
      },
      {
        id: "courses",
        icon: "book",
        label: "Recorded courses",
        title: "Recorded courses, in clear modules.",
        text: "Upload lessons, group them into modules and chapters, and let students learn whenever suits them.",
        points: [
          "Modules and chapters",
          "Students resume where they stopped",
          "Learn anytime, on any device",
        ],
        visual: "modules",
      },
      {
        id: "batches",
        icon: "layers",
        label: "Batches",
        title: "Batches, mapped to the right courses.",
        text: "Create batches, assign the right courses and track progress group by group.",
        points: [
          "Create and manage many batches",
          "Map students to specific courses",
          "Track progress batch by batch",
        ],
        visual: "batches",
      },
      {
        id: "certificates",
        icon: "award",
        label: "Certificates",
        title: "Certificates, issued automatically.",
        text: "When a student completes a course, a certificate with your logo and design is created and delivered.",
        points: [
          "Generated on completion",
          "Carries your branding",
          "Delivered to the student instantly",
        ],
        visual: "certificate",
      },
    ],
    steps: [
      ["Create", "Add your courses, lessons and batches."],
      ["Schedule", "Plan live classes and webinars."],
      ["Teach", "Students join, learn and track progress."],
      ["Certify", "Certificates go out when courses are complete."],
    ],
    cases: ["Coaching classes", "Skill courses", "Language teaching", "Test preparation", "Creators"],
    faq: [
      mini("Can I mix live and recorded classes?", "Yes. You can run live classes, recorded courses and one-to-one sessions side by side."),
      mini("Do students need to install anything?", "Students learn on your branded website, and on your own app if you choose to launch one."),
      mini("Can I organise students into groups?", "Yes. Create batches and assign each one the courses it needs."),
    ],
  },

  whatsapp: {
    hero: "wa-chat",
    sections: [
      {
        id: "replies",
        icon: "bolt",
        label: "Instant replies",
        title: "Reply the moment they message.",
        text: "New enquiries get an answer straight away, on the app students already use every day.",
        points: [
          "An instant reply to every new enquiry",
          "Ready-made answers to common questions",
          "Every conversation saved with the lead",
        ],
        visual: "wa-chat",
      },
      {
        id: "broadcasts",
        icon: "message",
        label: "Broadcasts",
        title: "Broadcasts to the right audience.",
        text: "Share offers, announcements and updates with the students who need to hear them.",
        points: [
          "Announcements and offers in one send",
          "Choose who receives each message",
          "Keep students engaged between classes",
        ],
        visual: "broadcast",
      },
      {
        id: "reminders",
        icon: "card",
        label: "Reminders",
        title: "Class and fee reminders on autopilot.",
        text: "Nudge students before every class, and help fees arrive on time without chasing anyone.",
        points: [
          "Reminders before each class",
          "Automatic fee reminders",
          "Fewer missed sessions and late payments",
        ],
        visual: "emi",
      },
    ],
    steps: [
      ["Connect", "Link your WhatsApp Business number."],
      ["Set replies", "Choose your instant reply and common answers."],
      ["Send", "Broadcast offers and announcements."],
      ["Automate", "Let reminders go out on their own."],
    ],
    cases: ["Admissions teams", "Class reminders", "Fee collection", "Course launches", "Student support"],
    faq: [
      mini("Do I need a separate app?", "No. Conversations appear in your Coachfyx inbox alongside Instagram and email."),
      mini("Can I send to many students at once?", "Yes. Broadcasts reach the audience you choose in one go."),
      mini("Who pays WhatsApp’s own charges?", "WhatsApp and similar providers bill for their own usage separately from Coachfyx."),
    ],
  },

  "ai-chatbot": {
    hero: "chatbot",
    sections: [
      {
        id: "answers",
        icon: "bolt",
        label: "Instant answers",
        title: "Answers, day and night.",
        text: "The chatbot replies to students and parents the moment they message, so no question waits until morning.",
        points: [
          "Common questions answered straight away",
          "Works on your connected channels",
          "Friendly, on-brand replies",
        ],
        visual: "chatbot",
      },
      {
        id: "leads",
        icon: "inbox",
        label: "Lead capture",
        title: "Turns conversations into leads.",
        text: "Contact details shared in chat land in your lead manager, ready for follow-up.",
        points: [
          "Names and numbers captured automatically",
          "Leads flow into your pipeline",
          "Feeds your reminders and workflows",
        ],
        visual: "profile",
      },
      {
        id: "handoff",
        icon: "users",
        label: "Human handoff",
        title: "Your team steps in when it matters.",
        text: "When someone needs a person, the conversation passes to your team with the full history.",
        points: [
          "Hand over with one click",
          "The full chat travels with it",
          "Everything stays in one inbox",
        ],
        visual: "inbox",
      },
    ],
    steps: [
      ["Teach it", "Give it your courses, fees and timings."],
      ["Connect", "Turn it on for your channels."],
      ["Reply", "It answers new enquiries instantly."],
      ["Hand off", "Your team takes over when needed."],
    ],
    cases: ["After-hours enquiries", "Parent questions", "Admissions desks", "Course launches"],
    faq: [
      mini("Can it answer anything?", "It answers the questions you prepare it for, and passes the rest to your team."),
      mini("Will I lose track of chats?", "No. Every conversation is saved in your inbox, and leads go to your lead manager."),
      mini("Can I turn it off?", "Yes. You stay in control of when and where the chatbot replies."),
    ],
  },

  instagram: {
    hero: "inbox",
    sections: [
      {
        id: "inbox",
        icon: "inbox",
        label: "One inbox",
        title: "Instagram sits beside everything else.",
        text: "Messages from your Instagram account appear in the same inbox as WhatsApp and email.",
        points: [
          "One place for every channel",
          "No app-hopping for your team",
          "Full history for each person",
        ],
        visual: "inbox",
      },
      {
        id: "leads",
        icon: "users",
        label: "Lead capture",
        title: "New contacts become leads.",
        text: "People who message you become leads automatically, with their source recorded.",
        points: [
          "Leads created from messages",
          "Source tracked as Instagram",
          "Followed up like any other lead",
        ],
        visual: "profile",
      },
      {
        id: "replies",
        icon: "message",
        label: "Quick replies",
        title: "Reply fast, or let automation answer.",
        text: "Answer personally or let ready replies and the chatbot handle common questions.",
        points: [
          "Quick replies for common questions",
          "Chatbot support when you’re busy",
          "A consistent voice across channels",
        ],
        visual: "channels",
      },
    ],
    steps: [
      ["Connect", "Link your Instagram account."],
      ["Receive", "Messages arrive in your inbox."],
      ["Reply", "Answer yourself or automate it."],
      ["Enrol", "Move the lead to a payment link."],
    ],
    cases: ["Creators", "Course launches", "Social-first academies", "Student questions"],
    faq: [
      mini("Do I need a new account?", "No. You connect the Instagram account you already use."),
      mini("Can I tell which leads came from Instagram?", "Yes. Each lead shows where it came from."),
      mini("Can the chatbot reply on Instagram?", "It can answer common questions so you reply faster."),
    ],
  },

  "zoom-classes": {
    hero: "zoom",
    sections: [
      {
        id: "calendar",
        icon: "calendar",
        label: "One calendar",
        title: "Every class and meeting on one calendar.",
        text: "Plan live sessions in one place while Zoom handles the video.",
        points: [
          "Classes and meetings together",
          "Clear weekly view",
          "Students always know what’s next",
        ],
        visual: "zoom",
      },
      {
        id: "links",
        icon: "video",
        label: "Links & reminders",
        title: "Links and reminders, sent for you.",
        text: "Students receive their joining link automatically, with a reminder before the session starts.",
        points: [
          "Joining links shared automatically",
          "Reminders before every session",
          "Fewer “where’s the link?” messages",
        ],
        visual: "calendar",
      },
      {
        id: "batches",
        icon: "layers",
        label: "Batches & attendance",
        title: "Batches and attendance, organised.",
        text: "Keep each batch tidy and review who attended after every class.",
        points: [
          "Classes tied to the right batch",
          "Attendance after each session",
          "Progress you can follow",
        ],
        visual: "batches",
      },
    ],
    steps: [
      ["Connect", "Link your Zoom account."],
      ["Schedule", "Add classes to the calendar."],
      ["Remind", "Links and reminders go out."],
      ["Review", "Check attendance afterwards."],
    ],
    cases: ["Live batches", "Webinars", "One-to-one sessions", "Demo classes"],
    faq: [
      mini("Do students need a Zoom account?", "That depends on your Zoom settings. Coachfyx shares the joining link for you."),
      mini("Can I run webinars too?", "Yes. Plan webinars and one-to-one sessions the same way."),
      mini("Is Zoom included?", "Zoom is a separate service and is billed by Zoom."),
    ],
  },

  email: {
    hero: "email",
    sections: [
      {
        id: "campaigns",
        icon: "mail",
        label: "Campaigns",
        title: "Campaigns that look the part.",
        text: "Send updates, offers and announcements to the audience you choose.",
        points: [
          "Updates and offers to your audience",
          "Clean, ready-to-send layouts",
          "Your branding throughout",
        ],
        visual: "email",
      },
      {
        id: "notifications",
        icon: "bell",
        label: "Notifications",
        title: "Student notifications, automatic.",
        text: "Class details, payment updates and announcements go out without anyone pressing send.",
        points: [
          "Emails for classes and payments",
          "Announcements to a whole batch",
          "Timely, consistent communication",
        ],
        visual: "followups",
      },
      {
        id: "tracking",
        icon: "chart",
        label: "Tracking",
        title: "See how every message performs.",
        text: "Check what was opened and clicked so your next email works harder.",
        points: [
          "Opens and clicks at a glance",
          "Compare campaigns",
          "Improve with every send",
        ],
        visual: "emailstats",
      },
      {
        id: "workflows",
        icon: "bolt",
        label: "Workflows",
        title: "Emails inside your workflows.",
        text: "Trigger emails as part of your follow-up rules so every enquiry keeps moving.",
        points: [
          "Send emails as steps in a workflow",
          "Combine with WhatsApp and reminders",
          "Set it up once, let it run",
        ],
        visual: "workflow",
      },
    ],
    steps: [
      ["Pick an audience", "Choose who should receive it."],
      ["Write", "Compose your message."],
      ["Send", "Send now or as part of a workflow."],
      ["Learn", "See opens and clicks."],
    ],
    cases: ["Course launches", "Fee reminders", "Event invites", "Newsletters"],
    faq: [
      mini("Can I email my whole batch?", "Yes. Send to a batch or any audience you choose."),
      mini("Can emails be automated?", "Yes. Use emails as steps in your workflows."),
      mini("Will I see how emails perform?", "You can review opens and clicks for each campaign."),
    ],
  },
};
