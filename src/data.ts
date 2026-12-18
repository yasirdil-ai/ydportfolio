export interface Metric {
  value: string;
  label: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  challenge: string;
  action: string;
  result: string;
  tools: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
}

export interface Service {
  title: string;
  forWho: string;
  outcome: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  readingTime: string;
  tags: string[];
  date: string;
}

export const METRICS: Metric[] = [
  {
    value: "11 / 8",
    label: "Schools & Brands",
    description: "Leading marketing across 11 schools and 8 brands in the UAE and Qatar.",
  },
  {
    value: "16,000+",
    label: "Students",
    description: "Students enrolled across the regional school portfolio.",
  },
  {
    value: "21,000+",
    label: "Qualified Enquiries",
    description: "Qualified enquiries generated a year across regional enrolment campaigns.",
  },
  {
    value: "12",
    label: "Team Across 3 Countries",
    description: "A 12-person marketing team managed across three countries.",
  },
  {
    value: "AED 5M",
    label: "Campaign Budget",
    description: "Annual campaign budget managed across paid and brand activity.",
  },
  {
    value: "15%",
    label: "YoY Growth",
    description: "Year-on-year growth delivered through focused enrolment and admissions alignment.",
  },
  {
    value: "~1M",
    label: "People Reached",
    description: "Reached through NGO behaviour-change and advocacy campaigns in Pakistan.",
  },
  {
    value: "2M",
    label: "Campaign Viewers",
    description: "Viewers reached by #Vote4Health in two months.",
  },
  {
    value: "100+",
    label: "Advocacy Events",
    description: "Advocacy and community events organised with local partners and stakeholders.",
  },
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Regional Marketing Manager – Middle East",
    company: "International Schools Partnership",
    location: "Dubai",
    period: "Dec 2024 – Present",
    summary:
      "Leading marketing across 11 schools (8 brands) and 16,000+ students in the UAE and Qatar with a 12-person team across three countries. Managing an AED 5M campaign budget, generating 21,000+ qualified enquiries a year, owning HubSpot and the HubSpot–iSAMS integration, and running shared campaign calendars adapted locally by each school.",
  },
  {
    role: "Head of Marketing and Admissions",
    company: "International Community Schools",
    location: "",
    period: "Feb – Dec 2024",
    summary:
      "Led marketing and admissions together across the group and built Zoho CRM from scratch to track family enquiries, follow-up, and conversion cleanly from first contact to enrolment.",
  },
  {
    role: "Marketing & Admissions Manager",
    company: "LEAMS Education",
    location: "",
    period: "Jan 2023 – Feb 2024",
    summary:
      "Owned enrolment marketing and admissions alignment, connecting paid digital campaigns, school events, and parent follow-up around clear weekly, 15-day, and monthly targets.",
  },
  {
    role: "Marketing Specialist",
    company: "Millennium Group",
    location: "",
    period: "2022 – 2023",
    summary:
      "Managed digital campaigns, email marketing, and content production to support commercial demand generation and brand awareness.",
  },
  {
    role: "Communication & Event Expert",
    company: "CESVI (Italian INGO)",
    location: "Pakistan",
    period: "2020 – 2022",
    summary:
      "Led NGO behaviour-change and advocacy communications with local partners, donors, and government stakeholders, reaching ~1 million people in Pakistan.",
  },
  {
    role: "Campaign and Event Coordinator",
    company: "SDPI",
    location: "Islamabad",
    period: "2015 – 2018",
    summary:
      "Coordinated national advocacy campaigns and 100+ advocacy events alongside policy stakeholders, media, and communities. Also served as President, Pakistan Youth Climate Network.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs1",
    title: "Regional Enrolment Growth Across 11 Schools",
    challenge:
      "11 schools across 8 brands in the UAE and Qatar needed consistent enrolment momentum while keeping each school's local voice and admissions process intact.",
    action:
      "Built a shared campaign and content calendar adapted locally by each school, took ownership of HubSpot lifecycle emails, nurture flows, lead scoring, and WhatsApp automation, and connected HubSpot to iSAMS for one family record from enquiry to enrolment.",
    result:
      "21,000+ qualified enquiries a year, 15% YoY growth across a portfolio of 16,000+ students, managed with an AED 5M campaign budget and a 12-person team across three countries.",
    tools: ["HubSpot", "iSAMS", "GA4", "Looker Studio", "Google & Meta Ads"],
  },
  {
    id: "cs2",
    title: "Building Zoho CRM From Scratch for Admissions",
    challenge:
      "Enquiries and admissions follow-up lacked a single source of truth, making it hard to track parent conversations and hold teams to clear response standards.",
    action:
      "Built Zoho CRM from scratch around the parent enquiry-to-enrolment journey, structuring lead capture, follow-up stages, lifecycle communication, and weekly reporting for marketing and admissions.",
    result:
      "Clear visibility from enquiry through admissions conversion, giving school teams a shared daily process instead of disconnected tracking.",
    tools: ["Zoho CRM/Mail", "GA4", "Looker Studio"],
  },
  {
    id: "cs3",
    title: "Enrolment Campaigns & Weekly Target Discipline",
    challenge:
      "Enrolment cycles move quickly and need steady coordination between campaign spend, enquiry quality, campus tours, and re-enrolment.",
    action:
      "Aligned marketing and admissions on weekly, 15-day, and monthly targets, editing scripts, ad content, and press releases for each brand and parent audience while tracking conversion by channel.",
    result:
      "Consistent enrolment pipeline management from first enquiry to admissions conversion and retention.",
    tools: ["Google & Meta Ads", "WordPress/CMS", "Canva", "Looker Studio"],
  },
  {
    id: "cs4",
    title: "#Vote4Health Behaviour-Change Campaign",
    challenge:
      "Needed broad public attention and community engagement around public health priorities within a tight two-month campaign window.",
    action:
      "Led behaviour-change communications built around community voice, local partners, and accessible storytelling tailored for wide public participation.",
    result:
      "Reached 2M viewers in two months and strengthened public dialogue with community and institutional stakeholders.",
    tools: ["Canva", "CapCut", "Buffer"],
  },
  {
    id: "cs5",
    title: "NGO Behaviour-Change & Advocacy Across Pakistan",
    challenge:
      "Complex social and climate issues required campaigns that worked on the ground with communities while meeting donor and government expectations.",
    action:
      "Designed and delivered multi-channel communications, community outreach, and stakeholder engagements in partnership with local organisations, donors, and government bodies.",
    result:
      "Reached ~1M people across Pakistan and delivered 100+ advocacy events with lasting partner engagement.",
    tools: ["WordPress/CMS", "Mailchimp", "Canva", "Buffer"],
  },
];

export const SERVICES: Service[] = [
  {
    title: "Enrolment Growth Leadership",
    forWho: "School Groups & Education Leaders",
    outcome:
      "Campaigns to enquiries to admissions conversion and retention, managed to weekly, 15-day, and monthly targets.",
  },
  {
    title: "CRM & Lifecycle Setup",
    forWho: "Marketing & Admissions Teams",
    outcome:
      "HubSpot or Zoho CRM ownership, lifecycle emails, nurture flows, lead scoring, WhatsApp automation, and clean handoffs.",
  },
  {
    title: "CRM & MIS Integration",
    forWho: "Multi-Campus Schools",
    outcome:
      "Practical HubSpot–iSAMS integration so every team works from one family record from enquiry to enrolment.",
  },
  {
    title: "Editorial & Content Systems",
    forWho: "Multi-Brand Organisations",
    outcome:
      "A shared campaign and content calendar adapted locally, with scripts, ads, and press releases edited for brand and audience.",
  },
  {
    title: "AI in Everyday Work",
    forWho: "Teams Stuck in Pilot Mode",
    outcome:
      "Project-managing AI and integration work out of pilot purgatory into daily use, with human judgement firmly on top.",
  },
  {
    title: "Behaviour-Change & Advocacy",
    forWho: "NGOs, Think Tanks & Public Partners",
    outcome:
      "Campaigns grounded in community voice, local partners, and clear donor and government engagement.",
  },
];

export const TECH_STACK = [
  "HubSpot",
  "Zoho CRM/Mail",
  "Salesforce (CRM level)",
  "Mailchimp",
  "Klaviyo",
  "MailPoet",
  "iSAMS",
  "ClickUp",
  "Monday.com",
  "Canva",
  "Figma",
  "CapCut",
  "Buffer",
  "WordPress/CMS",
  "GA4",
  "Looker Studio",
  "Google & Meta Ads",
];

export const EDUCATION = [
  { degree: "MSc Development Studies", school: "Iqra University (2014)" },
];

export const LANGUAGES = ["English", "Urdu", "Pashto"];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Why School Marketing Breaks Down Without One Family Record",
    excerpt:
      "Many schools spend heavily on ads while enrolments stay flat. More often than not, the problem is not lead volume — it is the gap between marketing, CRM, and admissions.",
    readingTime: "Short read",
    tags: ["Enrolment Growth", "CRM & Lifecycle"],
    date: "2026",
    content: `
      <p>Schools and education groups often invest steadily in paid campaigns and still struggle to turn enquiries into enrolled families. In most cases, the problem is not awareness. It is the disconnect between campaigns, CRM, and admissions.</p>

      <p>When teams work in separate tools, the same patterns show up quickly:</p>

      <ul class="list-disc pl-6 space-y-2 mb-6 text-slate-custom/70">
        <li>campaigns bring in enquiries without clear follow-up ownership</li>
        <li>admissions teams re-enter details manually across spreadsheets</li>
        <li>parents receive generic messages instead of timely, relevant information</li>
        <li>reporting arrives too late to adjust spend or follow-up</li>
      </ul>

      <h3>One Family Record From Enquiry to Enrolment</h3>
      <p>Connecting HubSpot with iSAMS changes how marketing and admissions work together. Instead of competing spreadsheets, both teams look at one family record from the first enquiry through campus visits, offers, enrolment, and re-enrolment.</p>

      <h3>Lifecycle Emails, Lead Scoring &amp; WhatsApp</h3>
      <p>Not every family is ready to enrol on day one. Parents research, compare schools, visit campuses, and talk it through at home. Structured lifecycle emails, nurture flows, lead scoring, and WhatsApp automation keep communication helpful and timely while admissions focuses on families ready to talk.</p>

      <h3>Weekly, 15-Day &amp; Monthly Targets</h3>
      <p>Clean reporting in GA4 and Looker Studio turns enrolment into a steady rhythm. Tracking enquiries, conversions, and retention on weekly, 15-day, and monthly targets lets teams spot bottlenecks early and fix them before the intake closes.</p>
    `,
  },
  {
    id: "blog-2",
    title: "Getting AI Projects Out of Pilot Purgatory",
    excerpt:
      "Most organisations have no shortage of AI experiments. The hard part is project-managing AI and integration work so teams actually use it every day.",
    readingTime: "Short read",
    tags: ["AI in Everyday Work", "Operations"],
    date: "2026",
    content: `
      <p>Almost every marketing team has tried AI tools. Far fewer have turned those experiments into reliable daily habits. Too many initiatives stall in what I call "pilot purgatory" — impressive in a demo, unused a month later.</p>

      <h3>Start With Everyday Friction</h3>
      <p>The best use cases are rarely flashy. Grammar checking, routine formatting, repetitive CRM tasks, and quality checks save hours every week when they sit inside the tools people already open.</p>

      <h3>Project-Manage Integrations Properly</h3>
      <p>Scaling AI or a CRM integration is mostly project management: clear owners, documented steps, real training for the team, and steady follow-through after launch. Without that discipline, people quietly return to old habits.</p>

      <h3>Human Judgement Stays on Top</h3>
      <p>AI is useful for speed, grammar, automation, and consistency checks. Brand voice, cultural context, and editorial judgement still belong to people who know the schools, parents, and communities they serve.</p>
    `,
  },
  {
    id: "blog-3",
    title: "Running One Calendar Across 11 Schools and 8 Brands",
    excerpt:
      "Multi-school marketing fails when head office forces identical campaigns everywhere — and fails just as fast when every campus starts from scratch.",
    readingTime: "Short read",
    tags: ["Editorial & Content", "Leadership"],
    date: "2026",
    content: `
      <p>Leading marketing across 11 schools and 8 brands in the UAE and Qatar means balancing two pressures at once: keeping high standards across the region while making sure every school sounds like itself.</p>

      <h3>Shared Structure, Local Adaptation</h3>
      <p>A shared campaign and content calendar gives everyone a clear plan around key enrolment windows, open days, and retention milestones. From there, each school adapts messaging, visuals, and stories to fit its own curriculum, leadership, and parent community.</p>

      <h3>Editing for Brand and Audience</h3>
      <p>Whether it is a video script, ad copy, or a press release, good editorial work makes the difference between noise and trust. Clear briefs and careful editing protect brand standards without slowing teams down.</p>

      <h3>Leading Across Three Countries</h3>
      <p>With a 12-person team spread across three countries, clarity beats micromanagement. Shared workspaces in ClickUp and Monday.com, predictable check-ins, and clear weekly targets keep work moving cleanly.</p>
    `,
  },
  {
    id: "blog-4",
    title: "What NGO Behaviour-Change Work Taught Me About Enrolment",
    excerpt:
      "Before education, I led NGO campaigns reaching ~1 million people in Pakistan. Listening to communities turned out to be the strongest training for school marketing.",
    readingTime: "Short read",
    tags: ["Behaviour-Change", "Strategy"],
    date: "2026",
    content: `
      <p>Before moving into education marketing, I spent years leading behaviour-change and advocacy campaigns in Pakistan — working with CESVI, SDPI, local partners, donors, and government stakeholders, reaching ~1 million people and delivering 100+ advocacy events.</p>

      <h3>People Act When They Feel Heard</h3>
      <p>In public health and climate advocacy, slogans never change behaviour on their own. Campaigns like #Vote4Health, which reached 2M viewers in two months, worked because they centred real community voices and practical concerns.</p>

      <h3>The Same Principle Applies to Families</h3>
      <p>Choosing a school is one of the biggest decisions a family makes. Parents want straight answers, visible proof, and genuine responsiveness from the first enquiry to re-enrolment. Treating marketing as clear, human communication — backed by reliable CRM follow-up — builds trust that lasts.</p>
    `,
  },
];
