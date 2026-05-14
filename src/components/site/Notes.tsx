import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const pyramid = [
  { tier: "Top Notes", items: ["Bergamot", "Pink Pepper", "Saffron"], delay: 0 },
  { tier: "Heart Notes", items: ["Rose de Mai", "Cardamom", "Iris"], delay: 0.15 },
  { tier: "Base Notes", items: ["Oud", "Amber", "Vetiver", "Vanilla"], delay: 0.3 },
];

export function Notes() {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".note-row", {
        x: -60, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.15,
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
      gsap.from(".note-pill", {
        scale: 0.6, opacity: 0, duration: 0.6, ease: "back.out(1.7)", stagger: 0.05,
        scrollTrigger: { trigger: ref.current, start: "top 65%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative bg-gradient-to-b from-background via-card/30 to-background py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 max-w-2xl">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold/80">Composition</span>
          <h2 className="mt-4 font-display text-5xl font-light leading-tight text-foreground md:text-6xl">
            A pyramid of <br/>
            <span className="text-gradient-gold italic">rare materials.</span>
          </h2>
        </div>
        <div className="space-y-10">
          {pyramid.map((row) => (
            <div key={row.tier} className="note-row grid items-center gap-6 border-t border-gold/10 pt-8 md:grid-cols-[200px_1fr]">
              <div>
                <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">{row.tier}</div>
              </div>
              <div className="flex flex-wrap gap-3">
                {row.items.map((n) => (
                  <span key={n} className="note-pill rounded-full border border-gold/30 bg-gold/5 px-5 py-2.5 font-display text-lg italic text-foreground">
                    {n}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
