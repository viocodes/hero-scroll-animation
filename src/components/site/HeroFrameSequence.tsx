import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 146;
const framePath = (i: number) =>
  `/frames/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;

export function HeroFrameSequence() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const images: HTMLImageElement[] = [];
    const state = { frame: 0 };
    let firstReady = false;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    };

    const render = () => {
      const img = images[Math.min(state.frame, FRAME_COUNT - 1)];
      if (!img || !img.complete) return;
      const cw = canvas.width / dpr;
      const ch = canvas.height / dpr;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    let loadedCount = 0;
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = framePath(i + 1);
      img.onload = () => {
        loadedCount++;
        setLoaded(loadedCount);
        if (!firstReady) {
          firstReady = true;
          resize();
        }
        if (i === Math.min(state.frame, FRAME_COUNT - 1)) render();
      };
      images.push(img);
    }

    window.addEventListener("resize", resize);
    resize();

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "+=4000",
      scrub: 0.6,
      pin: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        const f = Math.min(
          FRAME_COUNT - 1,
          Math.floor(self.progress * (FRAME_COUNT - 1)),
        );
        if (f !== state.frame) {
          state.frame = f;
          render();
        }
      },
    });

    // Intro animation
    const tl = gsap.timeline({ delay: 0.2 });
    const chars = titleRef.current?.querySelectorAll(".reveal-char") ?? [];
    gsap.set(chars, { yPercent: 110, opacity: 0 });
    tl.to(chars, {
      yPercent: 0,
      opacity: 1,
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.035,
    })
      .from(subRef.current, { y: 30, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.6")
      .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
      .from(scrollHintRef.current, { opacity: 0, duration: 0.8 }, "-=0.4");

    // Fade overlay text out as user scrolls
    gsap.to([titleRef.current, subRef.current, ctaRef.current, scrollHintRef.current], {
      opacity: 0,
      y: -40,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=600",
        scrub: true,
      },
    });

    return () => {
      trigger.kill();
      window.removeEventListener("resize", resize);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const splitTitle = (text: string) =>
    text.split("").map((ch, i) => (
      <span key={i} className="reveal-char">
        {ch === " " ? "\u00A0" : ch}
      </span>
    ));

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-background">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-black/45" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.85)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/60 via-background/10 to-background" />
      <div className="pointer-events-none absolute -left-1/4 top-1/3 h-[60vh] w-[60vh] rounded-full bg-gold/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-1/4 top-1/4 h-[50vh] w-[50vh] rounded-full bg-gold-deep/15 blur-[120px]" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <span className="mb-6 text-[10px] uppercase tracking-[0.5em] text-gold/80">
          Hamore Fragrance · Maison de Parfum
        </span>
        <h1
          ref={titleRef}
          className="font-display text-5xl font-light leading-[0.95] tracking-tight text-foreground md:text-7xl lg:text-[8.5rem]"
        >
          <span className="block overflow-hidden">
            {splitTitle("The Art of")}
          </span>
          <span className="mt-2 block overflow-hidden">
            <span className="text-gradient-gold italic">
              {splitTitle("Lasting Scent")}
            </span>
          </span>
        </h1>
        <p
          ref={subRef}
          className="mt-8 max-w-xl text-base font-light text-muted-foreground md:text-lg"
        >
          Rare oils, hand-poured in small batches. A signature you wear long after
          the room has emptied.
        </p>
        <div ref={ctaRef} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#collection"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-gold px-8 py-3.5 text-sm font-medium tracking-wide text-primary-foreground shadow-gold transition-transform hover:scale-[1.02]"
          >
            Explore Collection
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#story"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-8 py-3.5 text-sm font-light tracking-wide text-foreground/90 backdrop-blur-sm transition-colors hover:bg-gold/10"
          >
            Our Story
          </a>
        </div>

        <div
          ref={scrollHintRef}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-gold/70"
        >
          <span>Scroll</span>
          <span className="block h-10 w-px bg-gradient-to-b from-gold/80 to-transparent" />
        </div>
      </div>

      {/* Loader */}
      {loaded < FRAME_COUNT && (
        <div className="absolute bottom-4 right-6 z-20 text-[10px] uppercase tracking-[0.3em] text-gold/50">
          loading {Math.floor((loaded / FRAME_COUNT) * 100)}%
        </div>
      )}
    </section>
  );
}
