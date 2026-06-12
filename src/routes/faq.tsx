import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { FadeIn } from "@/components/animated-counter";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Citizen Hub" },
      { name: "description", content: "Answers to the most common questions about Citizen Hub — security, verification, pricing and partnerships." },
      { property: "og:title", content: "Citizen Hub FAQ" },
      { property: "og:description", content: "Common questions about verification, security and getting started." },
    ],
  }),
  component: FaqPage,
});

const faqs = [
  { q: "Who can use Citizen Hub?", a: "Citizens looking to manage and share verified credentials, employers hiring with confidence, and institutions that issue or validate academic and professional records." },
  { q: "How is my data protected?", a: "All records are encrypted in transit and at rest. Every action is logged in an audit trail, and only roles you authorize can view your documents." },
  { q: "Who verifies a credential?", a: "The institution that issued it. Citizen Hub routes the request directly to the source — never a third party." },
  { q: "How long does verification take?", a: "Most requests are resolved within 48 hours. Status updates are shown in real time on your dashboard." },
  { q: "Can I revoke access to my profile?", a: "Yes. Sharing is consent-based and revocable. You can disable access at any time." },
  { q: "Is Citizen Hub a social network?", a: "No. There are no feeds, likes or comments. We focus on verification, credentials and trust — nothing else." },
  { q: "What kinds of experience can be verified?", a: "Internships, attachments, volunteer work and part-time employment, in addition to academic and professional credentials." },
  { q: "How do institutions onboard?", a: "Institutions register, verify their official details, and receive a dashboard to receive and action verification requests." },
];

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Answers to the questions we hear most."
        body="If you can't find what you're looking for, contact us and we'll get back within one business day."
      />
      <section className="container-page py-20">
        <div className="mx-auto max-w-3xl divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <FadeIn key={f.q} delay={i * 0.04}>
                <div>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface"
                  >
                    <span className="text-base font-semibold text-foreground">{f.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.2 }} className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary text-foreground">
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>
    </>
  );
}
