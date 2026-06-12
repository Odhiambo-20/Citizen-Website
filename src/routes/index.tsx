import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ShieldCheck, FileCheck2, Building2, GraduationCap, UserCheck, ArrowRight,
  Lock, Sparkles, BadgeCheck, ScanSearch, Clock4, FileSignature,
} from "lucide-react";
import { AnimatedCounter, FadeIn } from "@/components/animated-counter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Citizen Hub — Verified People. Trusted Hiring." },
      { name: "description", content: "Store, verify and share credentials, qualifications and work experience through a secure platform trusted by employers and institutions." },
      { property: "og:title", content: "Citizen Hub — Verified People. Trusted Hiring." },
      { property: "og:description", content: "A trusted verification ecosystem for employment and professional development." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ValueGrid />
      <HowItWorksPreview />
      <UserTypesSection />
      <VerificationVisualizer />
      <FinalCta />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} aria-hidden />

      <motion.div style={{ y, opacity }} className="container-page relative pb-24 pt-20 md:pt-28">
        <FadeIn>
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-border bg-surface-elevated/70 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-success" />
            Now verifying credentials across 12 institutions
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="mt-6 text-center text-5xl leading-[1.02] text-foreground text-balance md:text-7xl lg:text-[88px]">
            Verified People.
            <br />
            <span className="shimmer-text">Trusted Hiring.</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-muted-foreground md:text-lg">
            Store, verify and share your credentials, qualifications and work experience through a secure platform trusted by employers and institutions.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link to="/login" className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-elev transition-transform hover:-translate-y-0.5">
              Create your profile
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/how-it-works" className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-elevated px-5 py-3 text-sm font-semibold text-foreground hover:bg-secondary">
              See how it works
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={0.45}>
          <HeroVisualization />
        </FadeIn>
      </motion.div>
    </section>
  );
}

function HeroVisualization() {
  return (
    <div className="relative mx-auto mt-16 max-w-5xl">
      <div className="absolute inset-x-10 -top-6 h-32 rounded-full bg-accent/20 blur-3xl" aria-hidden />
      <div className="relative grid gap-4 rounded-2xl border border-border bg-surface-elevated/80 p-4 shadow-elev backdrop-blur-xl md:grid-cols-3 md:p-6">
        {[
          { icon: UserCheck, label: "Candidate", title: "Amani Otieno", sub: "Software Engineer · Nairobi", chip: "Verified", delay: 0 },
          { icon: GraduationCap, label: "Institution", title: "University of Nairobi", sub: "BSc Computer Science · 2022", chip: "Confirmed", delay: 0.15 },
          { icon: Building2, label: "Employer", title: "Halisi Group Ltd", sub: "Verification request · #VR-0412", chip: "Approved", delay: 0.3 },
        ].map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 + c.delay, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                <c.icon className="h-3 w-3" /> {c.label}
              </div>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2 + c.delay, type: "spring", stiffness: 200 }}
                className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold text-success"
              >
                <BadgeCheck className="h-3 w-3" /> {c.chip}
              </motion.span>
            </div>
            <div className="mt-4">
              <div className="text-sm font-semibold text-foreground">{c.title}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">{c.sub}</div>
            </div>
            <div className="mt-4 space-y-1.5">
              {[0.9, 0.6, 0.4].map((w, j) => (
                <motion.div
                  key={j}
                  initial={{ width: 0 }}
                  animate={{ width: `${w * 100}%` }}
                  transition={{ duration: 1.2, delay: 1 + c.delay + j * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="h-1.5 rounded-full bg-gradient-to-r from-accent/60 to-accent/10"
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <svg className="pointer-events-none absolute inset-0 hidden md:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <motion.line
          x1="22" y1="50" x2="50" y2="50" stroke="oklch(0.55 0.13 230)" strokeWidth="0.2"
          strokeDasharray="2 1"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 1.6 }}
        />
        <motion.line
          x1="50" y1="50" x2="78" y2="50" stroke="oklch(0.55 0.13 230)" strokeWidth="0.2"
          strokeDasharray="2 1"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 1.8 }}
        />
      </svg>
    </div>
  );
}

function TrustStrip() {
  const stats = [
    { to: 12400, suffix: "+", label: "Verified citizens" },
    { to: 320, suffix: "+", label: "Partner employers" },
    { to: 48, suffix: "", label: "Accredited institutions" },
    { to: 99.7, suffix: "%", decimals: 1, label: "Verification accuracy" },
  ];
  return (
    <section className="border-y border-border bg-surface">
      <div className="container-page grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
        {stats.map((s, i) => (
          <FadeIn key={i} delay={i * 0.08}>
            <div className="text-center md:text-left">
              <div className="font-display text-4xl text-foreground md:text-5xl">
                <AnimatedCounter to={s.to} suffix={s.suffix} decimals={s.decimals ?? 0} />
              </div>
              <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function ValueGrid() {
  const items = [
    { icon: ShieldCheck, title: "Secure by design", body: "Bank-grade encryption, audit trails on every action, and role-based access for every actor in the workflow." },
    { icon: FileCheck2, title: "Document custody", body: "Upload IDs, certificates, licenses and letters once. Share them as verifiable references — not files." },
    { icon: ScanSearch, title: "Source verification", body: "Requests are routed directly to the issuing institution. No middlemen, no guesswork, no forgeries." },
    { icon: Clock4, title: "Fast turnaround", body: "Most verifications close within 48 hours. Real-time status keeps candidates and employers in sync." },
    { icon: Lock, title: "Consent first", body: "Citizens stay in control. Every share is logged, revocable and time-bound." },
    { icon: Sparkles, title: "Built to scale", body: "Designed for national rollouts — from a single employer to a country-wide credentialing fabric." },
  ];
  return (
    <section className="container-page py-24">
      <FadeIn>
        <SectionTitle eyebrow="Why Citizen Hub" title="A verification fabric for the modern workforce." />
      </FadeIn>
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <FadeIn key={i} delay={i * 0.05}>
            <div className="group h-full bg-card p-7 transition-colors hover:bg-surface-elevated">
              <div className="grid h-10 w-10 place-items-center rounded-md bg-secondary text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <it.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function HowItWorksPreview() {
  const steps = [
    { n: "01", t: "Citizen uploads", d: "Citizens add IDs, certificates, licenses, recommendation letters and experience records." },
    { n: "02", t: "Employer requests", d: "Employers send a verification request tied to a specific role or candidate." },
    { n: "03", t: "Institution confirms", d: "Issuing institutions verify directly at source — accept, reject, or request more info." },
    { n: "04", t: "Trust delivered", d: "Verified credentials are sealed with a reference number and audit log." },
  ];
  return (
    <section className="bg-surface py-24">
      <div className="container-page">
        <FadeIn>
          <SectionTitle eyebrow="How it works" title="Four steps. One source of truth." link={{ to: "/how-it-works", label: "Read the full flow" }} />
        </FadeIn>

        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block" aria-hidden />
          <ol className="grid gap-8 md:grid-cols-4">
            {steps.map((s, i) => (
              <FadeIn key={s.n} delay={i * 0.1}>
                <li className="relative">
                  <div className="relative grid h-14 w-14 place-items-center rounded-full border border-border bg-card font-display text-lg text-foreground shadow-soft">
                    {s.n}
                    <span className="absolute -inset-1 rounded-full border border-accent/30 pulse-ring" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </li>
              </FadeIn>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function UserTypesSection() {
  const types = [
    { icon: UserCheck, title: "Candidates", body: "Build a verified professional identity you can share with one link.", to: "/for-candidates" as const },
    { icon: Building2, title: "Employers", body: "Hire with confidence. Verify credentials at source before you make an offer.", to: "/for-employers" as const },
    { icon: GraduationCap, title: "Institutions", body: "Confirm or reject credential claims through a secure, auditable workflow.", to: "/for-institutions" as const },
  ];
  return (
    <section className="container-page py-24">
      <FadeIn><SectionTitle eyebrow="Built for everyone" title="One platform. Three trusted roles." /></FadeIn>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {types.map((t, i) => (
          <FadeIn key={t.title} delay={i * 0.1}>
            <Link to={t.to} className="group relative block h-full overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-elev">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl transition-all group-hover:bg-accent/30" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground">
                  <t.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-2xl text-foreground">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function VerificationVisualizer() {
  const rows = [
    { ref: "VR-0412", name: "BSc Computer Science", inst: "University of Nairobi", status: "Verified" },
    { ref: "VR-0411", name: "Internship — Backend Eng.", inst: "Halisi Group Ltd", status: "Verified" },
    { ref: "VR-0410", name: "Professional License #PE-2298", inst: "Engineers Board", status: "Pending" },
    { ref: "VR-0409", name: "Recommendation Letter", inst: "Prof. M. Wanjiku", status: "Verified" },
    { ref: "VR-0408", name: "TVET Certificate", inst: "Kabete National Polytechnic", status: "Rejected" },
  ];
  return (
    <section className="bg-surface py-24">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
        <FadeIn>
          <div>
            <SectionTitle align="left" eyebrow="Verification workflow" title="Every record carries a chain of trust." />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
              Each verification gets a reference number, a verifying institution, a timestamp and notes — sealed in an immutable audit log so employers and candidates always know where they stand.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                { i: FileSignature, t: "Reference number on every record" },
                { i: ShieldCheck, t: "Tamper-proof audit log" },
                { i: BadgeCheck, t: "Status routed in real time" },
              ].map((l, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-foreground">
                  <span className="grid h-7 w-7 place-items-center rounded-md bg-card text-accent shadow-soft"><l.i className="h-3.5 w-3.5" /></span>
                  {l.t}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="rounded-2xl border border-border bg-card p-1.5 shadow-elev">
            <div className="flex items-center justify-between rounded-t-xl bg-surface px-4 py-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-gold/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
              </div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Verification Console · Live</div>
              <div className="text-[10px] text-muted-foreground">v1.0</div>
            </div>
            <div className="divide-y divide-border px-2">
              {rows.map((r, i) => (
                <motion.div
                  key={r.ref}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="flex items-center justify-between gap-3 px-3 py-3.5 text-sm"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px]">{r.ref}</span>
                      <span className="truncate">{r.inst}</span>
                    </div>
                    <div className="mt-1 truncate font-medium text-foreground">{r.name}</div>
                  </div>
                  <StatusBadge status={r.status} />
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Verified: "bg-success/10 text-success",
    Pending: "bg-gold/15 text-gold-foreground",
    Rejected: "bg-destructive/10 text-destructive",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${map[status] ?? "bg-secondary text-muted-foreground"}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function FinalCta() {
  return (
    <section className="container-page py-24">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary to-[oklch(0.28_0.08_240)] p-10 text-primary-foreground md:p-16">
        <div className="absolute inset-0 grid-bg opacity-20" aria-hidden />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" aria-hidden />
        <div className="relative max-w-2xl">
          <h2 className="text-4xl text-balance md:text-5xl">Start with the truth. Build from there.</h2>
          <p className="mt-4 text-base text-primary-foreground/80">
            Join the citizens, employers and institutions building a trusted credentialing fabric — one verified record at a time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/login" className="inline-flex items-center gap-2 rounded-md bg-background px-5 py-3 text-sm font-semibold text-foreground hover:bg-background/90">
              Get verified <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10">
              Talk to our team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, align = "center", link }: { eyebrow: string; title: string; align?: "left" | "center"; link?: { to: "/how-it-works" | "/about"; label: string } }) {
  const a = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${a}`}>
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
        <span className="h-1 w-1 rounded-full bg-accent" /> {eyebrow}
      </div>
      <h2 className="mt-4 text-4xl text-foreground text-balance md:text-5xl">{title}</h2>
      {link && (
        <Link to={link.to} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
          {link.label} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
