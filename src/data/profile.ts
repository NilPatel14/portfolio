// All the text on the site lives here. Edit this file to update the website.

export const profile = {
  name: "Nil Patel",
  role: "AI Automation & Web Apps",
  location: "Ahmedabad, Gujarat, India",
  email: "pnil7877@gmail.com",
  // Phone is left off the public site on purpose. Add it here to show it in Contact.
  phone: "",
  // WhatsApp number with country code, digits only (e.g. "919876543210"). When set, a
  // "Chat on WhatsApp" button appears in the hero and in Contact.
  whatsapp: "",
  whatsappMessage: "Hi Nil, I saw your website and want to automate something in my business.",
  linkedin: "https://linkedin.com/in/nil-patel",
  // Contact form: get a free access key at https://web3forms.com (enter your email
  // and the key is emailed to you), then paste it here. Messages then arrive in your
  // inbox. While this is empty, the form opens the visitor's email app instead, with
  // their message already filled in.
  formAccessKey: "8b323018-ec7f-498f-aaf5-9b7a3a3eeaf5",
  formTopics: ["WhatsApp / AI assistant", "Bookings & reminders", "Leads & CRM", "Social media content", "Web app or website", "Not sure yet"],
  // Set this to your live address (e.g. "https://nilpatel.dev") so link previews
  // on LinkedIn and WhatsApp show the preview image.
  siteUrl: "https://nil-patel.pages.dev",
  // The hero headline. The `headlineEm` part is shown in the accent colour.
  headline: "Your business, running on",
  headlineEm: "autopilot.",
  intro:
    "I build AI assistants, WhatsApp automations and custom web apps for growing businesses. Enquiries get answered in seconds, bookings and reminders go out on their own, and your team stops copying data between apps.",
  stats: [
    { value: "24×7", label: "replies to your customers" },
    { value: "11", label: "business tools I've connected" },
    { value: "2+", label: "years building for real businesses" },
  ],
};

// The centre of the hero diagram.
export const hub = {
  title: "Autopilot",
  subtitle: "runs 24 × 7",
  tagline: "AI + automation",
};

// The ring around the centre of the hero diagram. The order is chosen so that
// long names sit on the diagonals, where there is room for them.
export const stack = [
  { name: "WhatsApp", group: "channels" },
  { name: "AI replies", group: "ai" },
  { name: "Website", group: "channels" },
  { name: "Shopify", group: "tools" },
  { name: "Google Sheets", group: "tools" },
  { name: "Reports", group: "ai" },
  { name: "Payments", group: "tools" },
  { name: "Instagram", group: "channels" },
  { name: "IndiaMART", group: "channels" },
  { name: "Email", group: "channels" },
  { name: "Reminders", group: "ai" },
  { name: "CRM", group: "tools" },
] as const;

export const groups = {
  channels: "Where customers reach you",
  ai: "What the AI handles",
  tools: "Tools it keeps updated",
} as const;

// "Sound familiar?" Everyday problems the services solve.
export const problems = [
  {
    icon: "clock",
    title: "Enquiries wait hours for a reply",
    text: "By the time someone answers, the customer has already messaged your competitor.",
  },
  {
    icon: "copy",
    title: "Staff copy the same data again and again",
    text: "From WhatsApp to Excel to your billing software, by hand, with mistakes.",
  },
  {
    icon: "bell",
    title: "Customers forget appointments and payments",
    text: "No-shows and late payments, because nobody had time to send a reminder.",
  },
  {
    icon: "video",
    title: "No time to post on social media",
    text: "You know reels and posts bring customers, but they never get made.",
  },
];

export const services = [
  {
    icon: "chat",
    title: "AI WhatsApp assistant",
    text: "An assistant that answers customer questions on WhatsApp in seconds, day and night, in English, Hindi or Gujarati, and hands over to your team when needed.",
    points: ["Answers prices, timings and FAQs", "Collects name, need and budget", "Sends hot leads to your phone"],
    goodFor: "Clinics, coaching classes, real estate, retail",
  },
  {
    icon: "calendar",
    title: "Bookings, reminders & payments",
    text: "Customers book a slot themselves, get automatic reminders, and pay through a UPI or card link. Fewer no-shows, faster payments.",
    points: ["Online booking calendar", "WhatsApp and email reminders", "Payment links and receipts"],
    goodFor: "Salons, gyms, doctors, tutors, consultants",
  },
  {
    icon: "users",
    title: "Lead capture & CRM",
    text: "Every enquiry from IndiaMART, Facebook and Instagram ads, your website and calls lands in one list, goes to the right salesperson, and gets followed up.",
    points: ["All lead sources in one place", "Auto-assign and follow-up reminders", "Dashboard of who converted"],
    goodFor: "Manufacturers, traders, B2B and sales teams",
  },
  {
    icon: "video",
    title: "Social media content engine",
    text: "Send your product photos and offers. The system writes captions and scripts, makes short reels and posters, and schedules them for you to approve.",
    points: ["Reels, posts and captions every week", "Your brand colours and logo", "You approve before anything goes live"],
    goodFor: "Shops, restaurants, D2C brands, local services",
  },
  {
    icon: "file",
    title: "Documents & data entry",
    text: "Invoices, bills, resumes and PDFs read automatically and turned into clean Excel or Google Sheets rows, so nobody types them by hand.",
    points: ["Reads PDFs and photos of bills", "Fills Excel, Sheets or your software", "Daily summary reports by email"],
    goodFor: "CA firms, accountants, HR and back offices",
  },
  {
    icon: "layout",
    title: "Websites & custom web apps",
    text: "Fast websites that bring enquiries, and custom apps built around how your business actually works: portals, dashboards, ERP add-ons.",
    points: ["Mobile-friendly and fast", "Admin panel you can use yourself", "Connected to your other tools"],
    goodFor: "Any business that has outgrown Excel",
  },
];

export const steps = [
  {
    title: "Free 30-minute call",
    text: "Tell me what eats your team's time. I'll suggest what's worth automating, and what isn't.",
  },
  {
    title: "Fixed quote in 48 hours",
    text: "A clear plan with the price and timeline in writing. No hourly surprises.",
  },
  {
    title: "Build & test together",
    text: "Most projects go live in 1–3 weeks. You see progress and try it before launch.",
  },
  {
    title: "Launch & support",
    text: "I set it up, train your team, and stay on call. Monthly care plans keep it running.",
  },
];

export const industries = [
  "Clinics & doctors",
  "Coaching classes",
  "Salons & gyms",
  "Real estate",
  "Manufacturers",
  "D2C & Shopify stores",
  "CA & accounting firms",
  "Event planners",
  "Restaurants & cafés",
  "Retail shops",
];

export const featured = [
  {
    id: "lead-automation",
    eyebrow: "Manufacturer · Sales team",
    title: "Every enquiry captured and followed up",
    summary:
      "Enquiries from IndiaMART, Facebook, Instagram and phone calls used to be scattered across inboxes. Now they land in one place automatically and go straight to the right salesperson.",
    outcome: "No enquiry slips through, even after the system was offline",
    flow: [],
    highlights: [
      "IndiaMART enquiries sync every 10 minutes and catch up without gaps after downtime.",
      "Repeat buyers are recognised, and leads are shared fairly across the sales team.",
      "Cloud calling: leads go to telecallers, and call recordings and results come back on their own.",
      "A dashboard shows enquiry trends, missed calls, and who is converting.",
    ],
    tags: ["IndiaMART", "Meta ads", "Cloud calling", "CRM"],
    badge: "Live in production",
  },
  {
    id: "shipping",
    eyebrow: "Manufacturer & D2C store · Dispatch team",
    title: "One-click shipping across four couriers",
    summary:
      "Staff used to check each courier's website for prices and book parcels one by one. Now they compare live prices and book with one click, with the label and pickup sorted automatically.",
    outcome: "Booking a parcel went from many manual steps to one click",
    flow: ["Order", "Live prices", "Book", "Label printed", "Tracking", "Delivered"],
    highlights: [
      "India Post, Delhivery, Blue Dart and Shiprocket in one screen.",
      "Picks the cheapest, fastest or best-value courier automatically.",
      "Customers get tracking emails and a public tracking page.",
      "Handles failed deliveries, returns and cash-on-delivery money.",
    ],
    tags: ["Couriers", "Shopify", "Tracking", "ERP"],
    badge: "",
  },
  {
    id: "whatsapp-dashboard",
    eyebrow: "Business teams",
    title: "WhatsApp conversations in one dashboard",
    summary:
      "A live view of every WhatsApp conversation, call and message across the team, connected to the company's customer records.",
    outcome: "Managers see every customer conversation in one place",
    flow: [],
    highlights: [
      "Live WhatsApp messages and calls in a single screen.",
      "Linked to customer and lead records automatically.",
      "Built so the team can reply and follow up from one place.",
    ],
    tags: ["WhatsApp", "Dashboard", "CRM"],
    badge: "",
  },
];

export const projects = [
  {
    title: "Online payments",
    kind: "Web app",
    text: "Cards, net banking and UPI payments that update orders and receipts automatically.",
  },
  {
    title: "Purchase approvals",
    kind: "Manufacturer",
    text: "Vendor onboarding and purchase orders with automatic approval steps instead of paper and email chains.",
  },
  {
    title: "Healthcare calling CRM",
    kind: "Healthcare company",
    text: "Patient leads with built-in calling: answer, track and follow up on calls from one dashboard.",
  },
  {
    title: "Membership platform",
    kind: "Community organisation",
    text: "Member sign-ups, profiles and renewals handled online, with admin access by role.",
  },
  {
    title: "Website rebuild",
    kind: "Website migration",
    text: "A slow WordPress site moved to a modern setup that loads much faster and is easier to manage.",
  },
  {
    title: "School management",
    kind: "Education",
    text: "Student and teacher records, timetables and class schedules in one simple app.",
  },
];

export const about = {
  paragraphs: [
    "I'm a developer in Ahmedabad. For over two years I've built software for manufacturers, healthcare companies, online stores and community organisations: lead systems, shipping tools, payment flows, dashboards and websites.",
    "Now I help businesses use AI and automation in a practical way. No hype and no jargon: we find the repetitive work, automate it properly, and make sure it keeps working when nobody is watching.",
  ],
  promises: [
    { icon: "chat", title: "You talk to the builder", text: "No sales team or middlemen. You deal with me directly." },
    { icon: "check", title: "Fixed price, agreed upfront", text: "You know the cost and timeline before work starts." },
    { icon: "lock", title: "You own everything", text: "Your data, accounts and code stay yours." },
  ],
  tools: ["Python", "Django", "React", "AI models", "WhatsApp API", "Shopify", "ERPNext", "Google Sheets", "Payment gateways"],
};

export const faqs = [
  {
    q: "How much does it cost?",
    a: "It depends on what you need, so every project gets a fixed quote after a free call. Small automations are a one-time setup fee. Bigger systems can be paid in milestones. Optional monthly support keeps everything running.",
  },
  {
    q: "I'm not technical. Is that a problem?",
    a: "Not at all. You tell me how your business works in your own words. I handle the technical side and train your team on the simple screens they'll use.",
  },
  {
    q: "How long does it take?",
    a: "Most automations go live in 1–3 weeks. Larger web apps take longer, and you'll get a timeline in the quote.",
  },
  {
    q: "Will the AI say wrong things to my customers?",
    a: "The assistant only answers from information you approve, such as your prices, timings and policies. When it isn't sure, it passes the chat to a person instead of guessing.",
  },
  {
    q: "What happens if something stops working?",
    a: "Everything I build logs errors and alerts me when something fails. With a support plan, I fix issues quickly and keep things updated.",
  },
  {
    q: "Is my customer data safe?",
    a: "Your data stays in accounts you own. I only use the access the work needs, and you can remove it any time.",
  },
  {
    q: "Do you only work with businesses in Ahmedabad?",
    a: "No. I'm based in Ahmedabad and happy to meet locally, but I work with businesses anywhere over call and WhatsApp.",
  },
];
