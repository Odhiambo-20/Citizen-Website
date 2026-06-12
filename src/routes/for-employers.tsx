import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { FadeIn, AnimatedCounter } from "@/components/animated-counter";
import { Building2, Search, FileCheck2, Briefcase, ClipboardCheck } from "lucide-react";

export const Route = createFileRoute("/for-employers")({
  head: () => ({
    meta: [
      { title: "For Employers — Hire with Confidence" },
      { name: "description", content: "Post jobs, search verified candidates, and confirm credentials at source before you make an offer." },
      { property: "og:title", content: "Citizen Hub for Employers" },
      { property: "og:description", content: "Verify candidate information at source. Hire with confidence." },
    ],
  }),
  component: ForEmployers,
});

function ForEmployers() {
  return (
    <>
      <PageHero
        eyebrow="For Employers"
        title="Hire with confidence. Verify at source."
        body="Post roles, search verified candidates, and request credential verification directly from the issuing institution."
      >
        <Link to="/login" className="inline-flex rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Create company profile</Link>
      </PageHero>

      <section className="container-page py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { i: Building2, t: "Create your company profile", d: "Industry, contact person, official email and phone — set once, used for every verification." },
            { i: Briefcase, t: "Post job openings", d: "Publish roles to reach a pool of citizens with verified credentials." },
            { i: Search, t: "Search candidates", d: "Filter by skills, education, experience and verification status." },
            { i: FileCheck2, t: "Request verification", d: "One click sends a verification request to the issuing institution — no calls, no follow-ups." },
            { i: ClipboardCheck, t: "Track every request", d: "Pending, Verified, Rejected — every status update logged in your dashboard." },
          ].map((c, i) => (
            <FadeIn key={c.t} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <c.i className="h-5 w-5 text-accent" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <div>
              <h2 className="text-4xl text-foreground md:text-5xl">Cut hiring risk. Keep your time.</h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                Forged certificates and inflated CVs cost employers millions every year. Citizen Hub eliminates that risk by anchoring every credential to its source.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: 67, s: "%", l: "Faster background checks" },
                { v: 320, s: "+", l: "Hiring employers" },
                { v: 48, s: "h", l: "Median turnaround" },
                { v: 99.7, s: "%", d: 1, l: "Verification accuracy" },
              ].map((s, i) => (
                <div key={i} className="rounded-2xl border border-border bg-card p-6">
                  <div className="font-display text-4xl text-foreground"><AnimatedCounter to={s.v} suffix={s.s} decimals={s.d ?? 0} /></div>
                  <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
