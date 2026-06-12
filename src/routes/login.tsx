import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, UserCheck, Building2, GraduationCap } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in or Register — Citizen Hub" },
      { name: "description", content: "Sign in to your verified profile or register as a citizen, employer or institution." },
      { property: "og:title", content: "Citizen Hub — Sign in" },
      { property: "og:description", content: "Access your verified profile, dashboards and verification workflow." },
    ],
  }),
  component: LoginPage,
});

const roles = [
  { id: "candidate", label: "Citizen", icon: UserCheck, desc: "Manage your verified credentials" },
  { id: "employer", label: "Employer", icon: Building2, desc: "Hire with verified candidates" },
  { id: "institution", label: "Institution", icon: GraduationCap, desc: "Verify or reject credential claims" },
] as const;

function LoginPage() {
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [role, setRole] = useState<(typeof roles)[number]["id"]>("candidate");

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} aria-hidden />

      <div className="container-page relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="hidden lg:block">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
            <span className="h-1 w-1 rounded-full bg-accent" /> Secure access
          </div>
          <h1 className="mt-5 text-5xl text-foreground text-balance md:text-6xl">Your credentials, protected.</h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Sign in to manage your verified profile, send or action requests, and stay in control of who sees what.
          </p>
          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-border bg-card p-5 text-sm">
            <div className="grid h-10 w-10 place-items-center rounded-md bg-gradient-to-br from-primary to-accent text-primary-foreground">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold text-foreground">Multi-factor authentication</div>
              <div className="text-xs text-muted-foreground">Every account is protected by industry-standard MFA.</div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-elev md:p-8"
        >
          <div className="grid grid-cols-2 rounded-md border border-border bg-surface p-1">
            {(["signin", "register"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`relative rounded-[6px] px-3 py-2 text-sm font-semibold capitalize transition-colors ${mode === m ? "text-primary-foreground" : "text-muted-foreground"}`}
              >
                {mode === m && (
                  <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-[6px] bg-primary" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                )}
                <span className="relative">{m === "signin" ? "Sign in" : "Register"}</span>
              </button>
            ))}
          </div>

          {mode === "register" && (
            <div className="mt-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">I am a…</div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {roles.map((r) => {
                  const active = role === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => setRole(r.id)}
                      className={`flex flex-col items-center gap-1.5 rounded-md border p-3 text-center transition-all ${active ? "border-accent bg-accent/5 text-foreground" : "border-border text-muted-foreground hover:border-accent/40"}`}
                    >
                      <r.icon className="h-4.5 w-4.5" />
                      <span className="text-xs font-semibold">{r.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{roles.find((r) => r.id === role)?.desc}</p>
            </div>
          )}

          <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
            {mode === "register" && (
              <Field label="Full name" type="text" />
            )}
            <Field label="Email" type="email" />
            <Field label="Password" type="password" />

            <button className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
              {mode === "signin" ? "Sign in" : "Create account"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            By continuing you agree to our terms and privacy policy.
          </p>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Need help? <Link to="/contact" className="font-semibold text-accent">Contact us</Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ label, type }: { label: string; type: string }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input type={type} required className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent" />
    </div>
  );
}
