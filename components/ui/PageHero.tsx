import Container from "./Container";
import { ReactNode } from "react";

export default function PageHero({ title, intro, crumb, children }: { title: string; intro: string; crumb: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-forest-950 text-white">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden>
        <defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#fff" strokeWidth="1" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#g)" />
      </svg>
      <Container className="relative py-16 sm:py-24">
        <p className="text-sm text-white/60">Home / {crumb}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </section>
  );
}
