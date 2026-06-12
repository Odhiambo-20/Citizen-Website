import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { FadeIn, AnimatedCounter } from "@/components/animated-counter";
import { Target, Eye, Heart, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Citizen Hub — Trust for Employment & Education" },
      { name: "description", content: "Citizen Hub is a trusted verification ecosystem for employment and professional development." },
      { property: "og:title", content: "About Citizen Hub" },
      { property: "og:description", content: "A trusted verification ecosystem for employment and professional development." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A trusted verification ecosystem for employment and professional development."
        body="We enable individuals to manage their professional records, employers to verify candidate information, and institutions to validate credentials through a secure, transparent process. By improving trust, Citizen Hub helps create stronger connections between talent, education and employment opportunities."
      />

      <section className="container-page py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Target, t: "Our mission", d: "Make credential verification effortless, secure and universally trusted." },
            { icon: Eye, t: "Our vision", d: "A workforce where every claim is provable, and every opportunity is earned on merit." },
            { icon: Heart, t: "Our values", d: "Privacy. Transparency. Accuracy. Respect for the citizen at every step." },
          ].map((c, i) => (
            <FadeIn key={c.t} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-border bg-card p-7">
                <c.icon className="h-6 w-6 text-accent" />
                <h3 className="mt-5 text-xl font-semibold text-foreground">{c.t}</h3>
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
              <h2 className="text-4xl text-foreground md:text-5xl">Trust isn't built. It's verified.</h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                Citizen Hub connects citizens, employers and institutions in one secure workflow so credentials carry the weight they deserve — from the issuer, all the way to the offer letter.
              </p>
              <Link to="/contact" className="mt-6 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Partner with us</Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: 12400, s: "+", l: "Citizens onboarded" },
                { v: 48, s: "", l: "Institution partners" },
                { v: 320, s: "+", l: "Employers hiring" },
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

      <section className="container-page py-20">
        <FadeIn>
          <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-7">
            <ShieldCheck className="h-6 w-6 shrink-0 text-success" />
            <p className="text-sm leading-relaxed text-foreground">
              Citizen Hub is not a social network. There are no feeds, likes or comments — just verified credentials, audited workflows, and tools that help people move forward in their careers.
            </p>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
