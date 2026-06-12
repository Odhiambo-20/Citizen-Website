import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/animated-counter";
import { UploadCloud, Send, ShieldCheck, FileCheck2 } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — Citizen Hub" },
      { name: "description", content: "From upload to verified record — see how Citizen Hub turns claims into trusted credentials." },
      { property: "og:title", content: "How Citizen Hub works" },
      { property: "og:description", content: "Citizens upload, employers request, institutions verify. One source of truth." },
    ],
  }),
  component: HowItWorks,
});

const steps = [
  { icon: UploadCloud, t: "Citizen uploads credentials", d: "Citizens add IDs, certificates, professional licenses, recommendation letters, internship and attachment letters. Records stay encrypted and private." },
  { icon: Send, t: "Employer requests verification", d: "Employers send a verification request linked to a role or candidate. The candidate is notified and grants consent before any record is shared." },
  { icon: ShieldCheck, t: "Institution verifies at source", d: "The issuing institution receives the request and confirms, rejects, or requests more information through their dashboard." },
  { icon: FileCheck2, t: "Verified record delivered", d: "A sealed record is issued with a reference number, verifying institution, date and notes — ready for the employer to act on." },
];

function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From a single upload to a verified, shareable record."
        body="Citizen Hub coordinates citizens, employers and institutions through one transparent workflow — so every credential carries a chain of trust."
      />

      <section className="container-page py-20">
        <div className="relative">
          <div className="absolute bottom-0 left-7 top-0 hidden w-px bg-gradient-to-b from-transparent via-border to-transparent md:block" aria-hidden />
          <ol className="space-y-10">
            {steps.map((s, i) => (
              <FadeIn key={s.t} delay={i * 0.08}>
                <li className="grid grid-cols-[auto_1fr] gap-6 md:gap-10">
                  <div className="relative">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 180, damping: 16 }}
                      className="grid h-14 w-14 place-items-center rounded-full border border-border bg-card text-accent shadow-soft"
                    >
                      <s.icon className="h-5 w-5" />
                    </motion.div>
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-7">
                    <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Step {String(i + 1).padStart(2, "0")}</div>
                    <h3 className="mt-2 text-2xl text-foreground">{s.t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                  </div>
                </li>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="container-page">
          <FadeIn>
            <h2 className="text-4xl text-foreground md:text-5xl">Every record includes</h2>
          </FadeIn>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {[
              "Verification status",
              "Verifying institution",
              "Verification date",
              "Verification notes",
              "Verification reference number",
              "Immutable audit log",
            ].map((t, i) => (
              <FadeIn key={t} delay={i * 0.05}>
                <div className="bg-card p-6 text-sm font-medium text-foreground">{t}</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
