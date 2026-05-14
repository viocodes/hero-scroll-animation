import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { n: "01", t: "Source", d: "Raw oils sourced from growers we know by name." },
  { n: "02", t: "Compose", d: "Each formula is built drop by drop, never rushed." },
  { n: "03", t: "Age", d: "Bottled and aged in cool, dark cellars for up to six months." },
  { n: "04", t: "Wear", d: "What's left is yours — a scent that becomes a signature." },
];

export function Craft() {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".craft-step", {
        y: 60, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="craft" ref={ref} className="relative bg-background py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 text-center">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold/80">The Craft</span>
          <h2 className="mt-4 font-display text-5xl font-light leading-tight text-foreground md:text-6xl">
            Slow, by <span className="text-gradient-gold italic">design.</span>
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-gold/15 bg-gold/15 md:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="craft-step bg-background p-10">
              <div className="font-display text-5xl text-gradient-gold">{s.n}</div>
              <h3 className="mt-6 text-lg font-medium tracking-wide text-foreground">{s.t}</h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
