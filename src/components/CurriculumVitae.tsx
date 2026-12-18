import { useState } from "react";
import { EXPERIENCE, TECH_STACK, EDUCATION, LANGUAGES } from "../data";
import { Section, Button } from "./UI";
import {
  Printer,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  GraduationCap,
  Globe,
  ArrowRight,
} from "lucide-react";

const CV_HIGHLIGHTS = [
  { value: "11 schools / 8 brands", detail: "Regional marketing leadership across the UAE and Qatar" },
  { value: "16,000+ students", detail: "Students across the regional school portfolio" },
  { value: "21,000+ qualified enquiries", detail: "Generated a year through enrolment demand generation" },
  { value: "12-person team", detail: "Managed across three countries" },
  { value: "AED 5M campaign budget", detail: "Annual budget across paid and brand campaigns" },
  { value: "15% YoY growth", detail: "Delivered through aligned marketing and admissions targets" },
  { value: "~1M people reached", detail: "NGO behaviour-change and advocacy campaigns in Pakistan" },
  { value: "2M viewers", detail: "#Vote4Health campaign reached in two months" },
  { value: "100+ advocacy events", detail: "Delivered with local partners, donors, and government" },
];

const CV_CAPABILITIES = [
  {
    title: "Enrolment growth",
    description:
      "Campaigns to enquiries to admissions conversion to retention and re-enrolment, managed against weekly, 15-day, and monthly targets.",
  },
  {
    title: "CRM & lifecycle",
    description:
      "HubSpot owner, lifecycle emails, nurture flows, lead scoring, WhatsApp automation, and HubSpot–iSAMS integration for one family record from enquiry to enrolment.",
  },
  {
    title: "Editorial & content",
    description:
      "Shared campaign and content calendar adapted locally by each school, with scripts, ad content, and press releases edited for brand and audience.",
  },
  {
    title: "AI in everyday work",
    description:
      "Project-managing and scaling AI and integration projects to get pilots out of \"pilot purgatory\" into daily use; AI for grammar checking, automation and quality, with human judgement on top.",
  },
  {
    title: "Behaviour-change communications",
    description:
      "Campaigns rooted in community voice, local partners, and donor and government engagement.",
  },
];

function buildPlainTextCV(): string {
  const lines: string[] = [
    "YASIR DIL",
    "Marketing Director / Head of Marketing | Enrolment Growth, CRM & Lifecycle",
    "Dubai, UAE | ydnkonline@gmail.com | +971 50 142 8596 | linkedin.com/in/yasirdil | ydnk.online",
    "",
    "TAGLINE",
    "I run marketing that fills schools — and campaigns that move communities.",
    "",
    "PROFILE",
    "14 years in communications and marketing since 2012. Currently Regional Marketing Manager – Middle East at International Schools Partnership, leading marketing across 11 schools (8 brands) in the UAE and Qatar. Before education, led NGO behaviour-change and advocacy campaigns reaching ~1 million people in Pakistan.",
    "",
    "KEY NUMBERS",
    ...CV_HIGHLIGHTS.map((item) => `- ${item.value}: ${item.detail}`),
    "",
    "WHAT I DO",
    ...CV_CAPABILITIES.map((cap) => `- ${cap.title}: ${cap.description}`),
    "",
    "CAREER",
    ...EXPERIENCE.map((exp) => {
      const orgLine = exp.location ? `${exp.company}, ${exp.location}` : exp.company;
      return `${exp.role} — ${orgLine} (${exp.period})\n  ${exp.summary}`;
    }),
    "",
    "TOOLS & PLATFORMS",
    TECH_STACK.join(", "),
    "",
    "EDUCATION",
    ...EDUCATION.map((edu) => `${edu.degree} — ${edu.school}`),
    "",
    "LANGUAGES",
    LANGUAGES.join(", "),
  ];
  return lines.join("\n");
}

export function CurriculumVitae() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextCV());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Section id="cv" className="border-t border-border-subtle">
      <div className="mb-16 px-6 md:px-0 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-xl">
          <span className="editorial-label">08 — CURRICULUM VITAE</span>
          <h2 className="text-5xl md:text-6xl font-display font-light text-text-primary mb-6 tracking-tight">
            Curriculum <span className="text-primary font-bold italic font-serif">Vitae</span>
          </h2>
          <p className="text-text-secondary text-sm font-light leading-relaxed">
            A concise, up-to-date record of my career across education marketing, CRM &amp; lifecycle, and NGO behaviour-change campaigns.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 print:hidden">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2.5 px-5 py-3 bg-surface border border-border-subtle rounded-lg text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-text-primary hover:border-primary/50 hover:text-primary transition-colors cursor-pointer"
          >
            {copied ? <Check size={14} className="text-primary" /> : <Copy size={14} />}
            <span>{copied ? "Copied Plain Text" : "Copy Plain Text"}</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2.5 px-5 py-3 bg-surface border border-border-subtle rounded-lg text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-text-primary hover:border-primary/50 hover:text-primary transition-colors cursor-pointer"
          >
            <Printer size={14} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Native In-Page CV Sheet */}
      <article className="bg-surface border border-border-subtle rounded-3xl shadow-2xl overflow-hidden">
        {/* Document Top Header */}
        <div className="p-8 md:p-14 border-b border-border-subtle bg-background/40">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-3">
              <div className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-primary">
                Marketing Director / Head of Marketing
              </div>
              <h3 className="text-4xl md:text-5xl font-serif italic text-text-primary tracking-tight">
                Yasir Dil
              </h3>
              <p className="text-sm font-mono uppercase tracking-[0.18em] text-text-secondary">
                Enrolment Growth · CRM &amp; Lifecycle · Demand Generation
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-xs text-text-secondary">
              <div className="flex items-center gap-2.5">
                <MapPin size={14} className="text-primary flex-shrink-0" />
                <span>Dubai, UAE</span>
              </div>
              <a
                href="mailto:ydnkonline@gmail.com"
                className="flex items-center gap-2.5 hover:text-primary transition-colors"
              >
                <Mail size={14} className="text-primary flex-shrink-0" />
                <span>ydnkonline@gmail.com</span>
              </a>
              <a
                href="tel:+971501428596"
                className="flex items-center gap-2.5 hover:text-primary transition-colors"
              >
                <Phone size={14} className="text-primary flex-shrink-0" />
                <span>+971 50 142 8596</span>
              </a>
              <a
                href="https://www.linkedin.com/in/yasirdil"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-primary transition-colors"
              >
                <Linkedin size={14} className="text-primary flex-shrink-0" />
                <span>linkedin.com/in/yasirdil</span>
              </a>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-border-subtle space-y-4">
            <p className="text-xl md:text-2xl font-display font-medium text-text-primary leading-snug">
              &ldquo;I run marketing that fills schools — and campaigns that move communities.&rdquo;
            </p>
            <p className="text-sm md:text-base text-text-secondary leading-relaxed font-light max-w-4xl">
              14 years in communications and marketing since 2012. Currently Regional Marketing Manager – Middle East at International Schools Partnership, leading marketing across 11 schools (8 brands) in the UAE and Qatar. Before education, led NGO behaviour-change and advocacy campaigns reaching ~1 million people in Pakistan.
            </p>
          </div>
        </div>

        {/* Document Body */}
        <div className="p-8 md:p-14 space-y-14">
          {/* Key Numbers */}
          <div>
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.35em] text-primary mb-6">
              Key Numbers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CV_HIGHLIGHTS.map((item) => (
                <div
                  key={item.value}
                  className="p-5 bg-background/50 border border-border-subtle rounded-2xl"
                >
                  <div className="text-base font-mono font-bold text-text-primary mb-1.5">
                    {item.value}
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed font-light">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* What I Do */}
          <div className="pt-10 border-t border-border-subtle">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.35em] text-primary mb-6">
              What I Do
            </h4>
            <div className="grid md:grid-cols-2 gap-6">
              {CV_CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.title}
                  className={`p-6 bg-background/40 border border-border-subtle rounded-2xl ${
                    idx === CV_CAPABILITIES.length - 1 ? "md:col-span-2" : ""
                  }`}
                >
                  <h5 className="text-base font-display font-bold text-text-primary mb-2">
                    {cap.title}
                  </h5>
                  <p className="text-sm text-text-secondary leading-relaxed font-light">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Career History */}
          <div className="pt-10 border-t border-border-subtle">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.35em] text-primary mb-8">
              Career History
            </h4>
            <div className="space-y-8">
              {EXPERIENCE.map((exp, idx) => (
                <div
                  key={idx}
                  className="grid md:grid-cols-12 gap-4 md:gap-8 pb-8 border-b border-border-subtle/60 last:border-b-0 last:pb-0"
                >
                  <div className="md:col-span-3">
                    <div className="text-xs font-mono font-bold text-primary uppercase tracking-wider">
                      {exp.period}
                    </div>
                    {exp.location && (
                      <div className="text-xs text-text-secondary/70 mt-1">{exp.location}</div>
                    )}
                  </div>
                  <div className="md:col-span-9 space-y-2">
                    <h5 className="text-lg md:text-xl font-display font-bold text-text-primary">
                      {exp.role}
                    </h5>
                    <div className="text-xs font-mono uppercase tracking-[0.18em] text-text-secondary font-bold">
                      {exp.company}
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed font-light pt-1">
                      {exp.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools, Education & Languages */}
          <div className="pt-10 border-t border-border-subtle grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.35em] text-primary mb-6">
                Tools &amp; Platforms
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {TECH_STACK.map((tool) => (
                  <span
                    key={tool}
                    className="px-3.5 py-2 bg-background/60 border border-border-subtle rounded-lg text-xs font-mono text-text-primary"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div>
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.35em] text-primary mb-4">
                  Education
                </h4>
                {EDUCATION.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-background/50 border border-border-subtle rounded-2xl flex items-start gap-4"
                  >
                    <GraduationCap size={18} className="text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-base font-display font-bold text-text-primary">
                        {edu.degree}
                      </div>
                      <div className="text-xs font-mono text-text-secondary mt-1">
                        {edu.school}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.35em] text-primary mb-4">
                  Languages
                </h4>
                <div className="p-5 bg-background/50 border border-border-subtle rounded-2xl flex items-center gap-4">
                  <Globe size={18} className="text-primary flex-shrink-0" />
                  <div className="text-sm font-mono font-bold text-text-primary tracking-wide">
                    {LANGUAGES.join(" · ")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <div className="mt-12 flex justify-center gap-4 print:hidden">
        <Button variant="outline" href="#contact" className="h-14 px-10 group">
          Get in Touch{" "}
          <ArrowRight size={14} className="ml-3 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </Section>
  );
}
