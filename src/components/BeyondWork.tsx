import { Section } from "./UI";
import { Users, Mic } from "lucide-react";

export function BeyondWork() {
  return (
    <Section
      id="beyond-work"
      className="border-t border-border-subtle bg-surface/10 py-28"
      containerClassName="max-w-5xl"
    >
      <div className="mb-12">
        <span className="editorial-label">12 — BEYOND WORK</span>
        <h2 className="text-3xl md:text-5xl font-display font-light text-text-primary tracking-tight">
          Beyond Work —{" "}
          <span className="font-bold text-primary italic">Off The Clock Cricket.</span>
        </h2>
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-text-secondary/60 mt-4">
          Outside the day job · Separate from professional work
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-8 bg-surface border border-border-subtle rounded-2xl flex items-start gap-5">
          <div className="p-3 bg-primary/10 text-primary rounded-xl flex-shrink-0">
            <Users size={18} />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-display font-bold text-text-primary">Asian Kings</h3>
            <p className="text-sm text-text-secondary leading-relaxed font-light">
              Captains Asian Kings, a Dubai amateur cricket club with 100+ players.
            </p>
          </div>
        </div>

        <div className="p-8 bg-surface border border-border-subtle rounded-2xl flex items-start gap-5">
          <div className="p-3 bg-primary/10 text-primary rounded-xl flex-shrink-0">
            <Mic size={18} />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-display font-bold text-text-primary">
              Off The Clock Cricket
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed font-light">
              Runs Off The Clock Cricket, a cricket media brand.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
