import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import logo from "@/assets/hamore-logo.jpg";

gsap.registerPlugin(ScrollTrigger);

export function Story() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".story-line", {
        y: 60, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
      gsap.to(".story-logo", {
        rotate: 360,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={ref} className="relative overflow-hidden bg-background py-40">
      <div className="absolute inset-0 radial-gold opacity-40" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:items-center">
        <div className="relative aspect-square">
          <div className="absolute inset-0 rounded-full bg-gradient-gold opacity-20 blur-3xl" />
          <img
            src={logo}
            alt="Hamore Fragrance"
            className="story-logo relative mx-auto h-full w-full max-w-md rounded-full object-cover ring-1 ring-gold/30 shadow-gold"
          />
        </div>
        <div>
          <span className="story-line text-[10px] uppercase tracking-[0.5em] text-gold/80">Our Story</span>
          <h2 className="story-line mt-4 font-display text-5xl font-light leading-tight text-foreground md:text-6xl">
            A house built <br />
            <span className="text-gradient-gold italic">around scent.</span>
          </h2>
          <p className="story-line mt-8 text-base font-light leading-relaxed text-muted-foreground">
            Hamore was founded on a simple belief: a fragrance should arrive
            slowly, settle deeply, and stay long after you've left the room.
          </p>
          <p className="story-line mt-4 text-base font-light leading-relaxed text-muted-foreground">
            Every bottle is composed by hand from raw materials we trust —
            Indian oud, Italian bergamot, Madagascan vanilla — then aged in
            small batches until they're ready to wear.
          </p>
          <div className="story-line mt-10 grid grid-cols-3 gap-6 border-t border-gold/15 pt-8">
            <div>
              <div className="font-display text-3xl text-gradient-gold">12+</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Years</div>
            </div>
            <div>
              <div className="font-display text-3xl text-gradient-gold">38</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Raw oils</div>
            </div>
            <div>
              <div className="font-display text-3xl text-gradient-gold">∞</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Hours aged</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
