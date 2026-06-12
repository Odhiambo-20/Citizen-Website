import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/animated-counter";
import { GraduationCap, CheckCircle2, XCircle, History, MailQuestion } from "lucide-react";

export const Route = createFileRoute("/for-institutions")({
  head: () => ({
    meta: [
      { title: "For Institutions — Verify Credentials at Source" },
      { name: "description", content: "Universities, colleges, TVETs, certification bodies and professional associations: verify or reject credential claims through a secure workflow." },
      { property: "og:title", content: "Citizen Hub for Institutions" },
      { property: "og:description", content: "Confirm or reject credentials through a secure, auditable workflow." },
    ],
  }),
  component: ForInstitutions,
});

function ForInstitutions() {
  return (
    <>
      <PageHero
        eyebrow="For Institutions"
        title="Confirm credentials through a secure, auditable workflow."
        body="Universities, colleges, TVETs, training centers, certification bodies and professional associations — Citizen Hub gives you one place to receive, action and audit every verification request."
      >
        <Link to="/login" className="inline-flex rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Register your institution</Link>
      </PageHero>

      <section className="container-page py-20">
        <FadeIn><h2 className="text-3xl text-foreground md:text-4xl">Take action with confidence</h2></FadeIn>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { i: CheckCircle2, t: "Verify", d: "Confirm legitimate credentials in seconds. Records are sealed with your institution's name and reference." },
            { i: XCircle, t: "Reject", d: "Decline invalid or unrecognized claims. Citizen and employer are notified instantly with reason." },
            { i: MailQuestion, t: "Request more info", d: "Need a registration number or supervisor name? Send a structured request without leaving the platform." },
          ].map((c, i) => (
            <FadeIn key={c.t} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-card p-7">
                <c.i className="h-6 w-6 text-accent" />
                <h3 className="mt-5 text-xl font-semibold text-foreground">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="container-page">
          <FadeIn>
            <div className="rounded-2xl border border-border bg-card p-7">
              <div className="flex items-center gap-3">
                <History className="h-5 w-5 text-accent" />
                <h3 className="text-xl font-semibold text-foreground">Verification notes you can choose</h3>
              </div>
              <ul className="mt-5 grid gap-3 md:grid-cols-2">
                {["Certificate Confirmed", "Record Not Found", "Awaiting Review", "Information Incomplete"].map((n, i) => (
                  <FadeIn key={n} delay={i * 0.05}>
                    <li className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground">
                      <GraduationCap className="h-4 w-4 text-accent" /> {n}
                    </li>
                  </FadeIn>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="container-page py-20">
        <FadeIn><h2 className="text-3xl text-foreground md:text-4xl">Built for institutions of every size</h2></FadeIn>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {["Universities", "Colleges", "TVETs", "Training Centers", "Certification Bodies", "Professional Associations"].map((d, i) => (
            <FadeIn key={d} delay={i * 0.05}>
              <div className="rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium text-foreground">{d}</div>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
