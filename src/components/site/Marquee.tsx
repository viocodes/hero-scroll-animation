export function Marquee() {
  const items = ["Maison de Parfum", "Established Paris", "Hand-Poured", "Aged in Oak", "Small Batch", "Rare Oils", "Hamore Fragrance"];
  const row = [...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-gold/15 bg-background py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />
      <div className="flex animate-[marquee_40s_linear_infinite] gap-12 whitespace-nowrap font-display text-2xl text-foreground/40 md:text-3xl">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className="italic">{t}</span>
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-33.333%)} }`}</style>
    </div>
  );
}
