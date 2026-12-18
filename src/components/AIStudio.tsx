import { motion } from "motion/react";
import { Section } from "./UI";
import { Workflow, Database, CheckCircle2, BarChart3, ArrowRight, Layers } from "lucide-react";
import { useState } from "react";

type TabId = "pilots" | "crm" | "editorial" | "targets";

interface TabDetail {
  id: TabId;
  label: string;
  eyebrow: string;
  heading: string;
  icon: typeof Workflow;
  summary: string;
  bullets: string[];
  stats: { label: string; val: string; color: string }[];
  tools: string[];
  note: string;
}

const TABS: TabDetail[] = [
  {
    id: "pilots",
    label: "Out of Pilot Purgatory",
    eyebrow: "AI & Integration Delivery",
    heading: "Getting Pilots Into Daily Use",
    icon: Workflow,
    summary:
      "Most teams do not need another isolated AI test. I project-manage and scale AI and integration projects so they move out of \"pilot purgatory\" and become part of how the team works every day.",
    bullets: [
      "Clear owners, timelines, and rollout plans in ClickUp and Monday.com",
      "Hands-on onboarding for marketing and admissions teams across three countries",
      "Practical checks after launch so teams keep using what is built",
    ],
    stats: [
      { label: "Portfolio Scope", val: "11 Schools / 8 Brands", color: "text-primary" },
      { label: "Team Led", val: "12 People", color: "text-text-primary" },
      { label: "Goal", val: "Daily Adoption", color: "text-emerald-500" },
    ],
    tools: ["HubSpot", "ClickUp", "Monday.com", "iSAMS"],
    note: "Technology only helps when the people running campaigns and admissions actually use it.",
  },
  {
    id: "crm",
    label: "HubSpot & iSAMS Sync",
    eyebrow: "CRM & Lifecycle",
    heading: "One Family Record From Enquiry to Enrolment",
    icon: Database,
    summary:
      "Owning HubSpot and connecting it with iSAMS removes the handoff gap between marketing and admissions — keeping lifecycle emails, nurture flows, lead scoring, and WhatsApp automation tied to one record.",
    bullets: [
      "HubSpot–iSAMS integration uniting marketing and admissions records",
      "Lifecycle emails, nurture flows, lead scoring, and WhatsApp automation",
      "Built Zoho CRM from scratch at International Community Schools",
    ],
    stats: [
      { label: "Annual Volume", val: "21,000+ Enquiries", color: "text-primary" },
      { label: "Core Record", val: "One Family View", color: "text-text-primary" },
      { label: "Student Base", val: "16,000+ Students", color: "text-emerald-500" },
    ],
    tools: ["HubSpot", "iSAMS", "Zoho CRM/Mail", "Salesforce (CRM level)"],
    note: "Clean CRM records mean parents get timely answers and admissions teams work without duplicate spreadsheets.",
  },
  {
    id: "editorial",
    label: "Quality & Grammar",
    eyebrow: "Editorial & Content",
    heading: "AI for Quality, Human Judgement on Top",
    icon: CheckCircle2,
    summary:
      "We use AI where it helps most — grammar checking, routine automation, and quality control — while human editorial judgement protects each school's voice, tone, and local cultural context.",
    bullets: [
      "Shared campaign and content calendar adapted locally by each school",
      "Scripts, ad content, and press releases edited for brand and audience",
      "AI-assisted grammar and consistency checks before anything goes live",
    ],
    stats: [
      { label: "School Brands", val: "8 Distinct Brands", color: "text-primary" },
      { label: "AI Role", val: "Grammar & Quality", color: "text-text-primary" },
      { label: "Final Sign-Off", val: "Human Judgement", color: "text-emerald-500" },
    ],
    tools: ["WordPress/CMS", "Canva", "Figma", "CapCut", "Buffer"],
    note: "Fast checks and clean templates free the team to focus on stories that parents and communities care about.",
  },
  {
    id: "targets",
    label: "Target Tracking",
    eyebrow: "Enrolment Discipline",
    heading: "Weekly, 15-Day & Monthly Targets",
    icon: BarChart3,
    summary:
      "Every campaign connects back to enquiries, admissions conversion, and retention/re-enrolment — tracked cleanly so budgets and messaging stay focused on what fills seats.",
    bullets: [
      "Weekly, 15-day, and monthly targets shared across marketing and admissions",
      "Campaign spend and channel reporting in GA4 and Looker Studio",
      "Budget discipline across an AED 5M annual campaign budget",
    ],
    stats: [
      { label: "Campaign Budget", val: "AED 5M", color: "text-primary" },
      { label: "Growth", val: "15% YoY", color: "text-emerald-500" },
      { label: "Cadence", val: "Weekly · 15-Day · Monthly", color: "text-text-primary" },
    ],
    tools: ["GA4", "Looker Studio", "Google & Meta Ads", "HubSpot"],
    note: "Clear targets keep everyone aligned from first click through re-enrolment.",
  },
];

export function AIStudio() {
  const [activeTab, setActiveTab] = useState<TabId>("pilots");
  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <Section
      id="ai-studio"
      className="relative border-t border-border-subtle bg-surface/30 dark:bg-transparent overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="mb-20">
        <span className="editorial-label">04 — AI IN EVERYDAY WORK</span>
        <h2 className="text-5xl md:text-7xl font-display font-light text-text-primary mb-8 tracking-tightest">
          AI in Everyday <span className="font-bold text-primary italic">Work.</span>
        </h2>
        <p className="text-text-secondary max-w-2xl font-light text-lg italic">
          Project-managing and scaling AI and integration projects — getting pilots out of &ldquo;pilot purgatory&rdquo; into daily use, with AI for grammar checking, automation and quality, and human judgement on top.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2">
          {TABS.map((feature) => (
            <button
              key={feature.id}
              onClick={() => setActiveTab(feature.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl border transition-all duration-300 text-left group ${
                activeTab === feature.id
                  ? "bg-primary text-background border-primary shadow-lg shadow-primary/20"
                  : "bg-surface/50 border-border-subtle text-text-secondary hover:border-primary/30 hover:bg-surface"
              }`}
            >
              <feature.icon
                size={18}
                className={activeTab === feature.id ? "" : "group-hover:text-primary transition-colors"}
              />
              <span className="text-xs font-bold uppercase tracking-widest">{feature.label}</span>
            </button>
          ))}

          <div className="mt-12 p-6 bg-surface/50 border border-border-subtle rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Layers className="text-primary" size={16} />
              <span className="text-[10px] font-mono font-bold text-text-primary uppercase tracking-widest">
                Working Rule
              </span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed font-light">
              Use AI for grammar checking, practical automation, and quality checks. Keep human judgement firmly on top.
            </p>
          </div>
        </div>

        {/* Panel Content */}
        <div className="lg:col-span-9">
          <div className="bg-surface/80 backdrop-blur-xl border border-border-subtle rounded-3xl p-8 md:p-12 min-h-[500px] relative overflow-hidden">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
              <div>
                <div className="text-[10px] font-mono font-bold text-primary uppercase tracking-[0.3em] mb-2">
                  {current.eyebrow}
                </div>
                <h3 className="text-3xl font-display font-bold text-text-primary">
                  {current.heading}
                </h3>
              </div>
              <div className="px-4 py-2 bg-background border border-border-subtle rounded-lg flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                <span className="text-[9px] font-mono font-bold text-text-secondary uppercase">
                  In Daily Use
                </span>
              </div>
            </div>

            {/* Key Facts Row */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {current.stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-background/50 border border-border-subtle p-6 rounded-2xl hover:border-primary/20 transition-colors"
                >
                  <div className="text-[9px] font-mono font-bold text-text-secondary/60 uppercase tracking-widest mb-2">
                    {stat.label}
                  </div>
                  <div className={`text-xl font-display font-bold ${stat.color}`}>{stat.val}</div>
                </div>
              ))}
            </div>

            {/* Detail Box */}
            <div className="relative border border-border-subtle rounded-2xl bg-background/30 p-8 overflow-hidden min-h-[240px] flex flex-col justify-center">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-10"
              >
                <div className="space-y-6">
                  <p className="text-text-secondary leading-relaxed font-light italic">
                    {current.summary}
                  </p>
                  <ul className="space-y-4">
                    {current.bullets.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-xs font-medium text-text-primary leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative bg-surface p-6 rounded-xl border border-border-subtle shadow-sm flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <span className="text-[9px] font-mono text-text-secondary uppercase tracking-widest">
                      Tools Used Here
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {current.tools.map((tool) => (
                        <span
                          key={tool}
                          className="text-[10px] font-mono font-bold px-3 py-1.5 bg-background border border-border-subtle text-text-primary rounded-sm"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed font-light pt-2 border-t border-border-subtle">
                      {current.note}
                    </p>
                  </div>

                  <a
                    href="#contact"
                    className="w-full py-3 bg-primary/10 text-primary hover:bg-primary hover:text-background transition-all rounded-lg text-[9px] font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    Discuss a Project <ArrowRight size={12} />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Footer Line */}
            <div className="mt-12 pt-8 border-t border-border-subtle flex justify-between items-center text-[8px] font-mono font-bold text-text-secondary/40 uppercase tracking-widest">
              <span>Yasir Dil · Marketing Leadership</span>
              <div className="flex gap-4">
                <span>UAE &amp; Qatar</span>
                <span>Human Judgement on Top</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
