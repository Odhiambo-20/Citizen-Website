import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/animated-counter";
import { FileText, Share2, ListChecks, IdCard, Award, Mail, Briefcase } from "lucide-react";

export const Route = createFileRoute("/for-candidates")({
  head: () => ({
    meta: [
      { title: "For Candidates — Build a Verified Professional Identity" },
      { name: "description", content: "Build a verified profile, upload your documents once, and share your credentials with employers in one secure link." },
      { property: "og:title", content: "Citizen Hub for Candidates" },
      { property: "og:description", content: "Prove who you are. Get hired faster." },
    ],
  }),
  component: ForCandidates,
});

function ForCandidates() {
  return (
    <>
      <PageHero
        eyebrow="For Candidates"
        title="Prove who you are. Get hired faster."
        body="Build a verified professional identity in one place — and share it with employers in a single secure link."
      >
        <Link to="/login" className="inline-flex rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Create your profile</Link>
      </PageHero>

      <section className="container-page py-20">
        <FadeIn><h2 className="text-3xl text-foreground md:text-4xl">What you can do</h2></FadeIn>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { i: IdCard, t: "Complete your profile", d: "Name, ID number, contact, location, education, skills and experience — in one place." },
            { i: FileText, t: "Upload documents once", d: "National ID, CV, academic certificates, professional licenses, recommendation, attachment and internship letters." },
            { i: Award, t: "Build a smart CV", d: "Generate a polished CV from your verified records — always current, always credible." },
            { i: ListChecks, t: "Track verification status", d: "See what's Pending, Verified or Rejected at a glance, with notes from the verifier." },
            { i: Share2, t: "Share securely", d: "Share your verified profile with employers via a private, revocable link." },
            { i: Briefcase, t: "Verify your experience", d: "Internships, attachments, volunteer and part-time work — all eligible for verification." },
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
        <div className="container-page">
          <FadeIn><h2 className="text-3xl text-foreground md:text-4xl">Documents you can upload</h2></FadeIn>
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {["National ID", "CV", "Academic Certificates", "Professional Licenses", "Recommendation Letters", "Attachment Letters", "Internship Letters"].map((d, i) => (
              <FadeIn key={d} delay={i * 0.04}>
                <li className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground">
                  <Mail className="h-4 w-4 text-accent" />
                  {d}
                </li>
              </FadeIn>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
