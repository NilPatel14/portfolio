// All the text on the site lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Nil Patel",
  role: "Python Full Stack Developer",
  secondaryRole: "Frappe / ERPNext Developer",
  location: "Ahmedabad, Gujarat, India",
  email: "pnil7877@gmail.com",
  // Phone is left off the public site on purpose. Add it here to show it in Contact.
  phone: "",
  linkedin: "https://linkedin.com/in/nil-patel",
  // Contact form: get a free access key at https://web3forms.com (enter your email
  // and the key is emailed to you), then paste it here. Messages then arrive in your
  // inbox. While this is empty, the form opens the visitor's email app instead, with
  // their message already filled in.
  formAccessKey: "8b323018-ec7f-498f-aaf5-9b7a3a3eeaf5",
  formTopics: ["Job opportunity", "Freelance project", "ERPNext help", "Something else"],
  // Set this to your live address (e.g. "https://nilpatel.dev") so link previews
  // on LinkedIn and WhatsApp show the preview image.
  siteUrl: "https://nil-patel.pages.dev",
  // The hero headline. The `headlineEm` part is shown in the accent colour.
  headline: "I build web apps",
  headlineEm: "end to end.",
  intro:
    "Python full stack developer working with Frappe, Django, React.js and Astro.js. I design the data model, write the APIs, build the interface and ship it, from ERP systems and integrations to fast websites.",
  stats: [
    { value: "2+", label: "years of full stack work" },
    { value: "12", label: "projects built" },
    { value: "11", label: "third-party integrations" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a Python full stack developer at Sanskar Technolab in Ahmedabad. For the last two years I've built web apps end to end on Frappe, Django, React.js and Astro.js for manufacturing, healthcare and community clients.",
    "A lot of my recent work connects business systems to the outside world: lead sources, cloud calling, e-commerce and couriers. I like software that keeps working at 3 a.m. It catches up after downtime, never books the same parcel twice, and tells someone when it fails.",
  ],
  services: [
    {
      icon: "layout",
      title: "Frontend",
      text: "Responsive interfaces in React.js, Astro.js and Vue.js with Tailwind CSS: live dashboards, portals and fast websites.",
    },
    {
      icon: "apps",
      title: "Backend & APIs",
      text: "Python with Frappe and Django: data models, REST APIs, workflows and background jobs on MariaDB, MySQL or PostgreSQL.",
    },
    {
      icon: "plug",
      title: "ERP & integrations",
      text: "Custom ERPNext modules, plus integrations with CRM, calling, e-commerce, payment and courier services that retry, respect rate limits and log errors.",
    },
  ],
};

// The ring around "Full stack" in the hero diagram. The order is chosen so that
// long names sit on the diagonals, where there is room for them.
export const stack = [
  { name: "React.js", group: "frontend" },
  { name: "Tailwind CSS", group: "frontend" },
  { name: "Astro.js", group: "frontend" },
  { name: "Frappe", group: "backend" },
  { name: "Python", group: "backend" },
  { name: "Django", group: "backend" },
  { name: "MariaDB", group: "data" },
  { name: "PostgreSQL", group: "data" },
  { name: "ERPNext", group: "erp" },
  { name: "India Post", group: "erp" },
  { name: "IndiaMART", group: "erp" },
  { name: "Shopify", group: "erp" },
] as const;

export const groups = {
  frontend: "Frontend",
  backend: "Backend",
  data: "Databases",
  erp: "ERP & integrations",
} as const;

export const featured = [
  {
    id: "logistics-hub",
    eyebrow: "Custom Frappe app · Dairy-tech manufacturer",
    title: "Multi-Carrier Logistics Hub",
    summary:
      "A shipping app for ERPNext. Staff compare live prices from every courier on a Delivery Note and book one in a click, which gets an AWB, a printable label and a pickup.",
    flow: ["Delivery Note", "Live rates", "Book", "AWB & label", "Tracking", "Delivered · NDR · RTO"],
    highlights: [
      "One adapter per courier: India Post, Delhivery, Blue Dart and Shiprocket. A new carrier needs only an adapter class and a provider record.",
      "Automatic carrier choice (cheapest, fastest, best value) and zone-based rate cards with fuel surcharge and GST.",
      "Bookings run as idempotent background jobs, so double clicks and retries never create a second AWB.",
      "Tracking through scheduled polling and carrier webhooks, customer emails and a public tracking page.",
      "Handles NDR re-attempts, RTO returns, COD remittance, shipping-cost journal entries, bulk shipping and pickup manifests.",
    ],
    tags: ["Python", "Frappe", "ERPNext", "JavaScript", "REST APIs", "Webhooks"],
    badge: "",
  },
  {
    id: "crm-integrations",
    eyebrow: "CRM integrations · Dairy-tech manufacturer",
    title: "Lead & Calling Integrations",
    summary:
      "IndiaMART, Meta Business and Runo connected to the ERPNext CRM, so every enquiry lands in one pipeline, goes to the right person and gets called.",
    flow: [],
    highlights: [
      "IndiaMART enquiries (calls, buy leads, direct and WhatsApp) sync every 10 minutes, resume without gaps after downtime and stay within API limits.",
      "Repeat-buyer detection, round-robin owners for domestic and international buyers, and call routing by receiving number.",
      "Enquiry dashboard with trend, outcome, owner performance, conversion rate and missed calls.",
      "Runo cloud calling: enquiries are allocated to telecallers, and call logs, recordings and results flow back through webhooks.",
    ],
    tags: ["Python", "Frappe", "ERPNext", "REST APIs", "Webhooks", "Dashboards"],
    badge: "IndiaMART sync live in production",
  },
  {
    id: "shopify",
    eyebrow: "E-commerce · D2C brand",
    title: "Shopify D2C Integration",
    summary:
      "Shopify orders, customers and products synced into Sales Orders, Delivery Notes and invoices, and connected to courier booking.",
    flow: [],
    highlights: [
      "Fixed real order-sync edge cases: tax-inclusive pricing, cancellations from webhooks, very long addresses and customers reused across buyers.",
      "D2C and COD shipping rules for the Logistics Hub, with AWBs pushed back to Shopify as fulfillments.",
      "Dispatch report that prepares Shopify orders for India Post bulk booking.",
    ],
    tags: ["Python", "Frappe", "Shopify API", "Webhooks"],
    badge: "",
  },
];

export const filters = [
  { id: "all", label: "All" },
  { id: "erpnext", label: "Frappe / ERPNext" },
  { id: "integration", label: "Integrations" },
  { id: "frontend", label: "Frontend" },
  { id: "django", label: "Django" },
] as const;

export const projects = [
  {
    title: "ERPNext Vendor Management & Procurement",
    kind: "Dairy-tech manufacturer",
    text: "Vendor onboarding, evaluation and lifecycle on ERPNext, plus automated purchase workflows, approval hierarchies and purchase order generation.",
    tags: ["Frappe", "ERPNext", "Python", "Jinja"],
    filters: ["erpnext"],
  },
  {
    title: "Healthcare CRM: Smart Flo Telephony",
    kind: "Healthcare company",
    text: "Tata Tele Smart Flo calling inside the ERPNext CRM, with a React.js dashboard to accept, hang up and monitor live calls, and follow-ups linked to patient leads.",
    tags: ["React.js", "Frappe", "ERPNext", "REST APIs"],
    filters: ["erpnext", "integration", "frontend"],
  },
  {
    title: "Real-Time WhatsApp Dashboard",
    kind: "Business teams",
    text: "A React.js view of live WhatsApp conversations, calls and messages, built on Gallabox and ERPNext APIs in a single interface.",
    tags: ["React.js", "Tailwind CSS", "Gallabox", "ERPNext"],
    filters: ["integration", "frontend"],
  },
  {
    title: "CCAvenue Payment Gateway",
    kind: "Frappe web app",
    text: "Cards, net banking and UPI with request encryption, response decryption, callbacks and status checks that update orders and payments automatically.",
    tags: ["Python", "Frappe", "JavaScript"],
    filters: ["erpnext", "integration"],
  },
  {
    title: "WordPress to Frappe + Astro.js",
    kind: "Website migration",
    text: "Moved a complex WordPress site to clean Frappe DocTypes and rebuilt the frontend in Astro.js for much faster loads and better Lighthouse scores.",
    tags: ["Astro.js", "TypeScript", "Tailwind CSS", "Frappe"],
    filters: ["erpnext", "frontend"],
  },
  {
    title: "Astro.js + Frappe Web Apps",
    kind: "Multiple clients",
    text: "Production web apps pairing Astro.js rendering with Frappe REST APIs for content, forms and data, without a traditional CMS.",
    tags: ["Astro.js", "JavaScript", "Frappe"],
    filters: ["erpnext", "frontend"],
  },
  {
    title: "Community Membership Platform",
    kind: "Community organisation",
    text: "Member registration, profiles, renewals and role-based admin access, built on custom Frappe DocTypes and workflows.",
    tags: ["Frappe", "Python", "JavaScript"],
    filters: ["erpnext"],
  },
  {
    title: "Student Management System",
    kind: "Freelance",
    text: "Student and teacher records, timetables and teacher scheduling across classes and divisions.",
    tags: ["Django", "AJAX", "Bootstrap", "SQLite"],
    filters: ["django"],
  },
  {
    title: "Harmoni: Event Staffing",
    kind: "Academic",
    text: "A platform where event companies post events and hire professional and on-demand staff, with role-based listings and search.",
    tags: ["Django", "JavaScript", "SQLite"],
    filters: ["django"],
  },
];

export const experience = [
  {
    company: "Sanskar Technolab Pvt. Ltd.",
    role: "Python Full Stack Developer",
    period: "Aug 2024 – Present",
    location: "Ahmedabad",
    points: [
      "Own projects end to end: requirements, backend design, frontend, deployment and support.",
      "Build custom ERPNext modules: DocTypes, workflows, approval hierarchies and automation.",
      "Integrate IndiaMART, Meta Business, Shopify, Runo, India Post, Delhivery, Blue Dart, Shiprocket, payment gateways and WhatsApp.",
      "Migrate legacy data into ERPNext with mapping, validation and reconciliation.",
      "Design Jinja print formats and email templates, and ship through Git-based deployments on Linux.",
    ],
  },
];

export const skills = [
  { title: "Backend", items: ["Python", "Frappe", "ERPNext", "Django", "Node.js", "REST APIs", "Jinja"] },
  { title: "Frontend", items: ["React.js", "Astro.js", "Vue.js", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap"] },
  {
    title: "ERPNext modules",
    items: ["CRM", "Sales", "Purchase", "Stock", "Accounting", "Manufacturing", "Logistics", "HR", "Marketing"],
  },
  {
    title: "Integrations",
    items: ["IndiaMART", "Meta Business", "Runo", "Smart Flo", "WhatsApp", "Shopify", "CCAvenue", "India Post", "Delhivery", "Blue Dart", "Shiprocket"],
  },
  { title: "Databases", items: ["MariaDB", "MySQL", "PostgreSQL", "SQLite"] },
  { title: "DevOps & tools", items: ["Git", "GitHub", "Linux", "Contabo", "Cloudflare", "Vercel", "Netlify", "AWS", "Postman"] },
];

export const education = [
  { degree: "Master of Computer Applications", school: "Dr. Babasaheb Ambedkar Open University", year: "2024 – 2026", note: "" },
  { degree: "Bachelor of Computer Applications", school: "Chimanbhai Patel Institute", year: "2024", note: "CGPA 8.36" },
];

export const achievements = ["Freelance and client projects delivered independently"];
