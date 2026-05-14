const press = [
  { name: "VOGUE", quote: "Quietly addictive." },
  { name: "GQ", quote: "Among the year's most accomplished launches." },
  { name: "MONOCLE", quote: "A house with rare patience." },
  { name: "WALLPAPER*", quote: "Every detail considered." },
];

export function Press() {
  return (
    <section className="relative border-y border-gold/15 bg-card/40 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center text-[10px] uppercase tracking-[0.5em] text-gold/80">As Featured In</div>
        <div className="grid gap-10 md:grid-cols-4">
          {press.map((p) => (
            <div key={p.name} className="text-center">
              <div className="font-display text-2xl tracking-[0.25em] text-foreground/80">{p.name}</div>
              <p className="mt-3 text-sm font-light italic text-muted-foreground">"{p.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
