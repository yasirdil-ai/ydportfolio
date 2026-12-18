/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar, Hero, OpenToStrip } from "./components/Navigation";
import { Metrics, CaseStudies, FeaturedCaseStudy } from "./components/Achievements";
import { Expertise } from "./components/Expertise";
import { AIStudio } from "./components/AIStudio";
import { ExperienceTimeline, Services, TechAndEducation, Contact } from "./components/Contact";
import { CurriculumVitae } from "./components/CurriculumVitae";
import { BeyondWork } from "./components/BeyondWork";
import { Section, Button } from "./components/UI";
import { motion, useScroll, useSpring } from "motion/react";
import summaryImage from "./assets/images/yasir_dil_portrait_1780308336658.png";
import { Info, Download, Linkedin, Mail } from "lucide-react";

import { Insights } from "./components/Insights";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative selection:bg-primary selection:text-background">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-[100] origin-left shadow-[0_0_10px_rgba(var(--primary-rgb),0.5)]"
        style={{ scaleX }}
      />

      <Navbar />

      <main>
        <Hero />
        <OpenToStrip />

        {/* 01 — Overview */}
        <Section
          id="summary"
          className="border-t border-border-subtle overflow-hidden"
          containerClassName="max-w-5xl relative"
        >
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10 animate-grid pointer-events-none" />

          <span className="editorial-label mb-12">01 — OVERVIEW</span>
          <div className="grid md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-8">
              <h2 className="text-3xl md:text-5xl font-display font-light text-text-primary leading-tight mb-12 tracking-tight">
                <span className="font-bold text-primary italic">Yasir Dil</span> is a Marketing Director and Head of Marketing with{" "}
                <span className="font-bold underline decoration-primary/20 underline-offset-[12px] decoration-4">
                  14 years
                </span>{" "}
                in communications and marketing since 2012 — focused on enrolment growth, CRM &amp; lifecycle, and demand generation.
              </h2>
              <div className="flex flex-col sm:flex-row gap-10 items-start">
                <div className="flex-shrink-0 w-28 h-28 rounded-2xl overflow-hidden border border-border-subtle p-1 hover:border-primary/30 transition-all duration-500 group">
                  <div className="w-full h-full rounded-xl overflow-hidden grayscale dark:grayscale hover:grayscale-0 transition-all duration-700">
                    <img
                      src={summaryImage}
                      alt="Yasir Dil"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <p className="text-lg md:text-xl text-text-secondary leading-relaxed font-light border-l-2 border-primary/20 pl-8">
                  Currently Regional Marketing Manager – Middle East at{" "}
                  <span className="text-text-primary font-medium">International Schools Partnership</span>, leading marketing across 11 schools (8 brands) in the UAE and Qatar. Before education, led NGO behaviour-change and advocacy campaigns reaching ~1 million people in Pakistan.
                </p>
              </div>
            </div>
            <div className="md:col-span-4 self-stretch">
              <div className="h-full flex flex-col justify-between py-2 space-y-12">
                <div className="space-y-6 border-l border-border-subtle pl-8">
                  <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary font-bold">
                    Focus Areas
                  </div>
                  <div className="text-xs font-bold uppercase tracking-widest text-text-primary/80 leading-loose">
                    Enrolment Growth
                    <br />
                    CRM &amp; Lifecycle
                    <br />
                    Editorial &amp; Content
                    <br />
                    AI in Everyday Work
                    <br />
                    Behaviour-Change Comms
                  </div>
                </div>

                <div className="flex items-center gap-3 px-4 py-3 bg-surface border border-border-subtle rounded-xl">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Info size={16} />
                  </div>
                  <div>
                    <div className="text-[8px] font-mono uppercase tracking-widest text-text-secondary">
                      Based In
                    </div>
                    <div className="text-xs font-display font-bold text-text-primary">
                      Dubai, UAE
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* 02 — Key Numbers */}
        <Metrics />

        {/* 03 — What I Do */}
        <Expertise />

        {/* 04 — AI in Everyday Work */}
        <AIStudio />

        {/* 05 — Featured Work */}
        <FeaturedCaseStudy />

        {/* 06 — Selected Work */}
        <CaseStudies />

        {/* 07 — Career */}
        <ExperienceTimeline />

        {/* 08 — Curriculum Vitae */}
        <CurriculumVitae />

        {/* 09 — How I Can Help */}
        <Services />

        {/* 10 — Tools, Education & Languages */}
        <TechAndEducation />

        {/* 11 — Writing & Notes */}
        <Insights />

        {/* 12 — Beyond Work */}
        <BeyondWork />

        {/* 13 — Contact */}
        <Contact />
      </main>

      <GlobalFooter />
    </div>
  );
}

function GlobalFooter() {
  return (
    <footer className="border-t border-border-subtle bg-background py-16 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 text-[11px] font-mono uppercase tracking-[0.2em] text-text-secondary/60">
        <div className="flex flex-col gap-2 items-center lg:items-start text-center lg:text-left">
          <span className="font-serif italic text-2xl text-text-primary capitalize font-normal tracking-wide">
            Yasir Dil
          </span>
          <span className="text-[10px] font-mono tracking-widest text-text-secondary/40">
            Marketing Director / Head of Marketing
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button href="#cv" className="h-11 px-6 rounded-xs">
            <Download size={13} /> Download CV
          </Button>
          <Button
            variant="outline"
            href="https://www.linkedin.com/in/yasirdil"
            className="h-11 px-6 rounded-xs"
          >
            <Linkedin size={13} /> LinkedIn
          </Button>
          <Button
            variant="outline"
            href="mailto:ydnkonline@gmail.com"
            className="h-11 px-6 rounded-xs"
          >
            <Mail size={13} /> Email
          </Button>
        </div>

        <div className="flex flex-col gap-1 items-center lg:items-end text-center lg:text-right">
          <span>Dubai, UAE</span>
          <span className="text-[9px] text-text-secondary/30">
            Enrolment Growth · CRM &amp; Lifecycle · Demand Generation
          </span>
        </div>
      </div>
    </footer>
  );
}
