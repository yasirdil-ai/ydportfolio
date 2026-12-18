import { motion, useInView, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CaseStudy, METRICS, CASE_STUDIES } from "../data";
import { Section, Button } from "./UI";
import { ArrowRight } from "lucide-react";

interface CaseStudyCardProps {
  cs: CaseStudy;
  index: number;
  key?: string;
}

export function AnimatedCounter({ value }: { value: string }) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: "some" });
  const [hasStarted, setHasStarted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isInView) {
      setHasStarted(true);
    }
  }, [isInView]);

  // Ensure counters never stall at 0 in iframes or above-the-fold mounts
  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setHasStarted(true);
        return;
      }
    }
    const timer = window.setTimeout(() => setHasStarted(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    const controls = animate(0, 1, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setProgress(latest),
      onComplete: () => setProgress(1),
    });
    return () => controls.stop();
  }, [hasStarted, value]);

  const tokens = value.split(/([0-9][0-9,]*)/g).filter(Boolean);

  return (
    <span ref={containerRef} className="tabular-nums font-mono inline-block">
      {tokens.map((token, idx) => {
        if (/^[0-9][0-9,]*$/.test(token)) {
          const target = parseInt(token.replace(/,/g, ""), 10);
          const useCommas = token.includes(",");
          const current =
            progress >= 0.999 ? target : Math.max(1, Math.round(target * progress));
          const formatted = hasStarted
            ? useCommas
              ? current.toLocaleString()
              : String(current)
            : token;
          return <span key={idx}>{formatted}</span>;
        }
        return (
          <span key={idx} className="text-primary">
            {token}
          </span>
        );
      })}
    </span>
  );
}

export function Metrics() {
  return (
    <Section id="metrics" className="relative border-t border-border-subtle">
      <div className="absolute inset-0 animate-grid opacity-5 pointer-events-none" />

      <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12">
        <div className="max-w-xl">
          <span className="editorial-label">02 — KEY NUMBERS</span>
          <h2 className="text-5xl md:text-7xl font-display font-light text-text-primary mb-6 tracking-tightest">
            Key <span className="font-bold text-primary italic">Numbers.</span>
          </h2>
        </div>
        <p className="text-text-secondary max-w-sm text-sm font-light leading-relaxed border-l border-primary/20 pl-6">
          Results across multi-school education marketing in the UAE and Qatar, and NGO behaviour-change campaigns in Pakistan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {METRICS.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="group relative overflow-hidden bg-surface border-t border-primary/40 border-r border-b border-l border-border-subtle p-8 rounded-2xl transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(0,212,170,0.1)]"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-[40px] rounded-full translate-x-12 -translate-y-12 group-hover:bg-primary/10 transition-all duration-700" />

            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="text-5xl font-mono font-bold text-text-primary mb-6 tracking-tighter">
                <AnimatedCounter value={metric.value} />
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-[1px] h-14 bg-border-subtle self-stretch flex-shrink-0" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary font-bold mb-2 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                    {metric.label}
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed font-light">
                    {metric.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

export function CaseStudies() {
  const otherCaseStudies = CASE_STUDIES.slice(1);
  return (
    <Section id="case-studies" className="border-t border-border-subtle bg-surface/10">
      <div className="mb-24 px-6 md:px-0">
        <span className="editorial-label">06 — SELECTED WORK</span>
        <h2 className="text-5xl md:text-7xl font-display font-light text-text-primary mb-6 tracking-tightest">
          Selected <span className="font-bold text-primary italic">Case Studies.</span>
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {otherCaseStudies.map((cs, index) => (
          <CaseStudyCard key={cs.id} cs={cs} index={index + 2} />
        ))}
      </div>
    </Section>
  );
}

export function FeaturedCaseStudy() {
  const cs = CASE_STUDIES[0];
  return (
    <Section id="featured-case" className="border-t border-border-subtle overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <span className="editorial-label">05 — FEATURED WORK</span>
          <h2 className="text-5xl md:text-7xl font-display font-light text-text-primary mb-12 leading-[0.95] tracking-tightest">
            Growing <br /> <span className="font-bold italic text-primary">Enrolment</span> <br /> Across 11 Schools.
          </h2>

          <div className="space-y-12">
            <div className="p-8 bg-surface border border-border-subtle rounded-2xl relative group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl" />
              <h4 className="text-[10px] font-mono uppercase tracking-[0.4em] text-text-secondary/40 mb-6">The Challenge</h4>
              <p className="text-lg text-text-secondary leading-relaxed font-light italic relative z-10 border-l-2 border-primary/30 pl-8">
                {cs.challenge}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <h4 className="text-[10px] font-mono uppercase tracking-[0.4em] text-primary font-bold">What I Did</h4>
                <p className="text-xs text-text-secondary leading-relaxed font-light">
                  {cs.action}
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-mono uppercase tracking-[0.4em] text-text-secondary/40">The Result</h4>
                <p className="text-xl font-display font-bold text-text-primary leading-snug">
                  {cs.result}
                </p>
              </div>
            </div>

            <div className="pt-8 flex flex-wrap gap-2">
              {cs.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-[9px] font-mono font-bold uppercase tracking-widest text-primary/70 px-3 py-1 bg-primary/5 border border-primary/10 rounded-xs"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="pt-8">
              <Button href="#case-studies" className="h-14 px-12 group">
                VIEW MORE WORK <ArrowRight size={14} className="ml-4 group-hover:translate-x-2 transition-transform" />
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-square lg:aspect-auto lg:h-[750px] bg-surface/50 backdrop-blur-xl border border-border-subtle p-12 flex flex-col justify-end rounded-3xl group overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[100px] rounded-full group-hover:bg-primary/10 transition-all duration-1000" />
          <div className="absolute -top-10 -right-10 text-[180px] font-display font-black text-text-primary/[0.03] leading-none select-none pointer-events-none group-hover:text-text-primary/[0.05] transition-all duration-1000">
            01
          </div>

          <div className="space-y-12 relative z-10">
            <div className="flex items-center gap-6">
              <div className="w-12 h-px bg-primary" />
              <div className="text-primary font-mono text-[10px] tracking-[0.4em] uppercase font-bold">Regional Portfolio</div>
            </div>

            <div className="space-y-2">
              <div className="text-7xl md:text-8xl font-mono font-bold text-text-primary leading-none tracking-tighter">
                <AnimatedCounter value="21,000+" />
              </div>
              <div className="text-lg font-mono uppercase tracking-tighter text-text-secondary/60">
                Qualified Enquiries a Year
              </div>
            </div>

            <div className="p-6 bg-background/50 border border-border-subtle rounded-2xl max-w-sm backdrop-blur-md">
              <div className="text-[10px] font-mono text-text-secondary/40 uppercase mb-4">Enrolment &amp; CRM Alignment</div>
              <p className="text-xs text-text-secondary font-light leading-relaxed">
                11 schools across 8 brands, 16,000+ students, AED 5M campaign budget, 15% YoY growth, and a 12-person team across three countries — connected through HubSpot and iSAMS into one family record from enquiry to enrolment.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function CaseStudyCard({ cs, index }: CaseStudyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className="group relative overflow-hidden bg-surface border border-border-subtle p-12 flex flex-col justify-between min-h-[580px] rounded-3xl hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_0_30px_rgba(0,212,170,0.1)] transition-all duration-500"
    >
      <div className="absolute top-10 left-12 text-[10px] font-mono font-bold uppercase tracking-widest text-primary/70">
        CASE STUDY · 0{index}
      </div>

      <div className="absolute top-0 right-0 p-8 text-4xl font-mono font-bold text-text-primary/[0.05] group-hover:text-primary transition-colors">
        0{index}
      </div>

      <div className="relative z-10 mt-12 mb-8">
        <h3 className="text-4xl md:text-5xl font-display font-light leading-[0.95] tracking-tightest text-text-primary group-hover:text-primary transition-colors">
          {cs.title}
        </h3>
        <div className="h-[1px] bg-primary w-0 group-hover:w-full transition-all duration-500 mt-4" />
      </div>

      <div className="space-y-6 relative z-10 my-4">
        <div className="flex gap-4 items-start">
          <span className="w-1.5 h-1.5 bg-primary mt-1.5 flex-shrink-0" />
          <div>
            <h5 className="text-[9px] font-mono uppercase tracking-[0.4em] mb-1.5 text-text-secondary/40 font-bold">CHALLENGE</h5>
            <p className="text-sm leading-relaxed text-text-secondary font-light font-display">{cs.challenge}</p>
          </div>
        </div>

        <div className="flex gap-4 items-start">
          <span className="w-1.5 h-1.5 bg-primary mt-1.5 flex-shrink-0" />
          <div>
            <h5 className="text-[9px] font-mono uppercase tracking-[0.4em] mb-1.5 text-text-secondary/40 font-bold">WHAT I DID</h5>
            <p className="text-sm leading-relaxed text-text-secondary font-light font-display">{cs.action}</p>
          </div>
        </div>

        <div className="flex gap-4 items-start">
          <span className="w-1.5 h-1.5 bg-primary mt-1.5 flex-shrink-0" />
          <div>
            <h5 className="text-[9px] font-mono uppercase tracking-[0.4em] mb-1.5 text-text-secondary/40 font-bold">RESULT</h5>
            <p className="text-sm leading-relaxed text-text-primary font-bold font-display">{cs.result}</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-6 pt-6 border-t border-border-subtle flex flex-wrap gap-2">
        {cs.tools.map((tool) => (
          <span
            key={tool}
            className="text-[10px] font-mono px-3 py-1 bg-background border border-border-subtle text-text-secondary/60 rounded-sm"
          >
            {tool}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
