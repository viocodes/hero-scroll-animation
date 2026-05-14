import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import orren from "@/assets/product-orren.jpg";
import rehnor from "@/assets/product-rehnor.jpg";
import scene from "@/assets/product-rehnor-scene.jpg";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    name: "Orren",
    tag: "Amber · Oud · Saffron",
    desc: "A liquid sunset. Warm amber laid over smoky oud, finished with a thread of crimson saffron.",
    img: orren,
    price: "€220",
  },
  {
    name: "Rehnor",
    tag: "Smoke · Leather · Vanilla",
    desc: "A study in restraint. Soft smoke, supple leather and a quiet warmth that lingers on skin.",
    img: rehnor,
    price: "€240",
  },
  {
    name: "Rehnor Noir",
    tag: "Cardamom · Cedar · Lemon Peel",
    desc: "Cool citrus thrown against charred cedar. Bright, then deep, then unforgettable.",
    img: scene,
    price: "€260",
  },
];

export function Collection() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cards = ref.current?.querySelectorAll<HTMLElement>(".product-card") ?? [];
    cards.forEach((card, i) => {
      gsap.from(card, {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: i * 0.1,
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
      });
      const img = card.querySelector("img");
      if (img) {
        gsap.to(img, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });
  }, []);

  return (
    <section id="collection" ref={ref} className="relative bg-background py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 max-w-2xl">
          <span className="text-[10px] uppercase tracking-[0.5em] text-gold/80">The Collection</span>
          <h2 className="mt-4 font-display text-5xl font-light leading-tight text-foreground md:text-6xl">
            Three signatures. <br />
            <span className="text-gradient-gold italic">One obsession.</span>
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article key={p.name} className="product-card group relative overflow-hidden rounded-2xl border border-gold/15 bg-card">
              <div className="relative h-[460px] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="h-[120%] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              </div>
              <div className="relative p-8">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-3xl text-foreground">{p.name}</h3>
                  <span className="text-sm text-gold">{p.price}</span>
                </div>
                <p className="mt-2 text-[10px] uppercase tracking-[0.35em] text-gold/70">{p.tag}</p>
                <p className="mt-5 text-sm font-light leading-relaxed text-muted-foreground">{p.desc}</p>
                <button className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-foreground transition-colors hover:text-gold">
                  Discover <span>→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
