import logo from "@/assets/hamore-logo.jpg";

export function Footer() {
  return (
    <footer id="contact" className="relative border-t border-gold/15 bg-background py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="Hamore" className="h-12 w-12 rounded-full object-cover ring-1 ring-gold/40" />
            <span className="font-display text-xl tracking-wider">HAMORE FRAGRANCE</span>
          </div>
          <p className="mt-6 max-w-xs text-sm font-light text-muted-foreground">
            Hand-poured perfumes, made to last and to be remembered.
          </p>
        </div>
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.4em] text-gold/80">Visit</h4>
          <p className="mt-4 text-sm font-light text-muted-foreground">
            Atelier Hamore<br/>14 Rue de Saintonge<br/>75003 Paris
          </p>
        </div>
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.4em] text-gold/80">Stay close</h4>
          <form className="mt-4 flex gap-2">
            <input
              type="email"
              placeholder="your@email"
              className="flex-1 rounded-full border border-gold/30 bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-gold focus:outline-none"
            />
            <button className="rounded-full bg-gradient-gold px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-primary-foreground">
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-gold/10 px-6 pt-8 text-[10px] uppercase tracking-[0.3em] text-muted-foreground/70">
        <span>© {new Date().getFullYear()} Hamore Fragrance</span>
        <span>Made slowly · in Paris</span>
      </div>
    </footer>
  );
}
