import { useEffect, useState } from "react";
import logo from "@/assets/hamore-logo.jpg";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-gold/15 bg-background/70 backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:py-5">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="Hamore Fragrance" className="h-10 w-10 rounded-full object-cover ring-1 ring-gold/40" />
          <span className="hidden font-display text-lg tracking-wider text-foreground sm:inline">
            HAMORE <span className="text-gold">·</span> FRAGRANCE
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.3em] text-foreground/70 md:flex">
          <a href="#collection" className="transition-colors hover:text-gold">Collection</a>
          <a href="#story" className="transition-colors hover:text-gold">Story</a>
          <a href="#craft" className="transition-colors hover:text-gold">Craft</a>
          <a href="#contact" className="transition-colors hover:text-gold">Contact</a>
        </nav>
        <a href="#collection" className="rounded-full border border-gold/40 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold/10">
          Shop
        </a>
      </div>
    </header>
  );
}
