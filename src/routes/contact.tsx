import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/animated-counter";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Citizen Hub" },
      { name: "description", content: "Get in touch with the Citizen Hub team. We respond to every enquiry within one business day." },
      { property: "og:title", content: "Contact Citizen Hub" },
      { property: "og:description", content: "Talk to our team about partnerships, institutions and verification." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about trust."
        body="Whether you're a candidate, employer, or institution — we'd love to hear from you."
      />
      <section className="container-page py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <FadeIn>
            <div className="space-y-6">
              {[
                { i: Mail, t: "Email", v: "hello@citizenhub.io" },
                { i: Phone, t: "Phone", v: "+254 700 000 000" },
                { i: MapPin, t: "Office", v: "Nairobi, Kenya" },
              ].map((c) => (
                <div key={c.t} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
                  <div className="grid h-10 w-10 place-items-center rounded-md bg-secondary text-accent"><c.i className="h-4.5 w-4.5" /></div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.t}</div>
                    <div className="mt-1 text-sm font-semibold text-foreground">{c.v}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="rounded-2xl border border-border bg-card p-7"
            >
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center py-16 text-center">
                  <CheckCircle2 className="h-12 w-12 text-success" />
                  <h3 className="mt-4 text-2xl text-foreground">Message received</h3>
                  <p className="mt-2 max-w-sm text-sm text-muted-foreground">Thanks for reaching out. A team member will reply within one business day.</p>
                </motion.div>
              ) : (
                <div className="grid gap-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Full name" name="name" required />
                    <Field label="Email" name="email" type="email" required />
                  </div>
                  <Field label="Organisation" name="org" />
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message</label>
                    <textarea required rows={5} className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent" />
                  </div>
                  <button className="group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
                    Send message <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              )}
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input id={name} name={name} type={type} required={required} className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent" />
    </div>
  );
}
