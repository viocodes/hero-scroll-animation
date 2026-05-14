import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Quote() {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".q-word", {
        y: 40, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.04,
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  const quote = "A great fragrance does not announce itself — it remembers you.".split(" ");
  return (
    <section ref={ref} className="relative overflow-hidden bg-background py-40">
      <div className="absolute inset-0 radial-gold opacity-30" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <span className="font-display text-7xl text-gradient-gold">“</span>
        <p className="-mt-10 font-display text-3xl font-light leading-tight text-foreground md:text-5xl">
          {quote.map((w, i) => (
            <span key={i} className="q-word mr-3 inline-block">{w}</span>
          ))}
        </p>
        <div className="mt-10 text-[10px] uppercase tracking-[0.4em] text-gold/80">— Camille Hamore, Founder</div>
      </div>
    </section>
  );
}
