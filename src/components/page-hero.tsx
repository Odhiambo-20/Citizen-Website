import { ReactNode } from "react";
import { FadeIn } from "@/components/animated-counter";

export function PageHero({ eyebrow, title, body, children }: { eyebrow: string; title: string; body: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} aria-hidden />
      <div className="container-page relative py-20 md:py-28">
        <FadeIn>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
            <span className="h-1 w-1 rounded-full bg-accent" /> {eyebrow}
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="mt-5 max-w-3xl text-5xl text-foreground text-balance md:text-6xl">{title}</h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{body}</p>
        </FadeIn>
        {children && <FadeIn delay={0.3}><div className="mt-8">{children}</div></FadeIn>}
      </div>
    </section>
  );
}
