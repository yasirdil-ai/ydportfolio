import { motion } from "motion/react";
import { Section } from "./UI";
import { TrendingUp, Database, FileText, Cpu, Users } from "lucide-react";

export function Expertise() {
  const categories = [
    {
      title: "Enrolment Growth",
      icon: <TrendingUp size={20} />,
      items: [
        "Campaigns to enquiries to admissions conversion",
        "Retention and re-enrolment planning",
        "Weekly, 15-day, and monthly targets",
        "Paid acquisition on Google & Meta Ads",
        "Tracking performance in GA4 & Looker Studio",
        "Managing AED 5M annual campaign budget",
      ],
      glow: "hover:shadow-primary/5",
    },
    {
      title: "CRM & Lifecycle",
      icon: <Database size={20} />,
      items: [
        "HubSpot ownership across regional schools",
        "Lifecycle emails and parent nurture flows",
        "Lead scoring and admissions routing",
        "WhatsApp automation for parent follow-up",
        "HubSpot–iSAMS integration",
        "One family record from enquiry to enrolment",
      ],
      glow: "hover:shadow-secondary/5",
    },
    {
      title: "Editorial & Content",
      icon: <FileText size={20} />,
      items: [
        "Shared campaign and content calendar",
        "Adapted locally by each school",
        "Scripts edited for brand and audience",
        "Ad copy and campaign messaging",
        "Press releases and school communications",
        "Consistent standards across 8 brands",
      ],
      glow: "hover:shadow-primary/5",
    },
    {
      title: "AI in Everyday Work",
      icon: <Cpu size={20} />,
      items: [
        "Project-managing AI and integration projects",
        "Getting pilots out of \"pilot purgatory\" into daily use",
        "AI for grammar checking and consistency",
        "Practical workflow automation and quality checks",
        "Team training and adoption across three countries",
        "Human judgement firmly on top",
      ],
      glow: "hover:shadow-primary/10 border-primary/20",
      featured: true,
    },
    {
      title: "Behaviour-Change Communications",
      icon: <Users size={20} />,
      items: [
        "Putting community voice at the centre",
        "Working closely with local partners",
        "Donor and government engagement",
        "Public health and climate advocacy campaigns",
        "Campaigns reaching ~1M people in Pakistan",
        "100+ advocacy events delivered",
      ],
      glow: "hover:shadow-secondary/5",
    },
  ];

  return (
    <Section id="expertise" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full animate-grid opacity-5 pointer-events-none" />

      <div className="mb-24 flex justify-between items-end">
        <div className="max-w-xl">
          <span className="editorial-label">03 — WHAT I DO</span>
          <h2 className="text-5xl md:text-7xl font-display font-light text-text-primary tracking-tightest">
            What I <span className="font-bold text-primary italic">Do.</span>
          </h2>
        </div>
        <div className="hidden md:block text-[8px] font-mono text-text-secondary/30 uppercase tracking-[0.5em] vertical-text">
          YASIR DIL · CORE WORK
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className={`group relative p-10 bg-surface border border-border-subtle rounded-3xl transition-all duration-500 overflow-hidden ${cat.glow} ${
              cat.featured ? "border-primary/20 lg:col-span-2 shadow-lg" : ""
            }`}
          >
            {cat.featured && (
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[60px] rounded-full -translate-y-12 translate-x-12" />
            )}

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <div
                  className={`p-3 rounded-xl ${
                    cat.featured ? "bg-primary text-background" : "bg-primary/10 text-primary"
                  } transition-transform duration-500 group-hover:scale-110`}
                >
                  {cat.icon}
                </div>
                <div className="text-[10px] font-mono text-text-secondary/20 font-bold group-hover:text-primary transition-colors">
                  0{i + 1}
                </div>
              </div>

              <h3
                className={`text-xl font-display font-bold text-text-primary mb-8 ${
                  cat.featured ? "text-primary" : ""
                }`}
              >
                {cat.title}
              </h3>

              <ul
                className={
                  cat.featured
                    ? "grid sm:grid-cols-2 gap-x-8 gap-y-4"
                    : "space-y-4"
                }
              >
                {cat.items.map((item, j) => (
                  <li
                    key={j}
                    className="text-xs text-text-secondary/80 font-medium flex items-start gap-3 group-hover:text-text-primary transition-colors leading-relaxed"
                  >
                    <span
                      className={`w-1.5 h-1.5 mt-2 flex-shrink-0 rounded-full ${
                        cat.featured ? "bg-primary animate-pulse" : "bg-primary/40"
                      }`}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Animated Bottom Light */}
            <div className="absolute bottom-0 left-10 right-10 h-[1px] bg-linear-to-r from-transparent via-primary/50 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
