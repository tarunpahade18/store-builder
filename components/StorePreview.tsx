"use client";
import { useMemo, useState } from "react";
import { StoreConfig, inr } from "@/lib/templates";

export default function StorePreview({ store }: { store: StoreConfig }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = useMemo(
    () => store.products.reduce((sum, p) => sum + (cart[p.id] || 0) * p.price, 0),
    [cart, store.products],
  );
  const bg = store.dark ? "#0b0f17" : "#ffffff";
  const fg = store.dark ? "#f5f7fa" : "#141414";
  const muted = store.dark ? "#9aa7b8" : "#6b7280";
  const card = store.dark ? "#131a26" : "#f7f7f5";

  return (
    <div className="relative h-full overflow-y-auto" style={{ background: bg, color: fg }}>
      {store.banner && (
        <div className="px-4 py-2 text-center text-[12px] font-semibold text-white" style={{ background: store.accent }}>
          {store.banner}
        </div>
      )}
      <header className="sticky top-0 z-10 flex items-center justify-between px-5 py-3 backdrop-blur"
        style={{ background: store.dark ? "rgba(11,15,23,.9)" : "rgba(255,255,255,.92)", borderBottom: `1px solid ${store.dark ? "#1e293b" : "#eee"}` }}>
        <div>
          <div className="text-[17px] font-extrabold tracking-tight">{store.brand}</div>
          <div className="text-[10px]" style={{ color: muted }}>{store.tagline}</div>
        </div>
        <nav className="hidden gap-4 text-[12px] font-medium sm:flex" style={{ color: muted }}>
          <span>Shop</span><span>Bestsellers</span><span>About</span>
        </nav>
        <button onClick={() => setCartOpen(true)} className="rounded-full px-3.5 py-1.5 text-[12px] font-bold text-white" style={{ background: store.accent }}>
          Cart{count > 0 ? ` (${count})` : ""}
        </button>
      </header>

      <section className="px-6 pb-8 pt-10 text-center">
        <div className="mx-auto mb-3 w-fit rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest"
          style={{ background: store.accent + "1a", color: store.accent }}>{store.category} · New season</div>
        <h1 className="mx-auto max-w-md text-[34px] font-extrabold leading-[1.05] tracking-tight">{store.headline}</h1>
        <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed" style={{ color: muted }}>{store.subhead}</p>
        <button className="mt-5 rounded-full px-6 py-2.5 text-[13px] font-bold text-white shadow-lg" style={{ background: store.accent }}>
          {store.cta} →
        </button>
        <div className="mt-4 flex justify-center gap-5 text-[11px]" style={{ color: muted }}>
          <span>★ 4.8 · 12,400+ reviews</span><span>COD available</span><span>7-day returns</span>
        </div>
      </section>

      <section className="px-5 pb-8">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-[16px] font-extrabold">Bestsellers</h2>
          <span className="text-[11px] font-semibold" style={{ color: store.accent }}>View all →</span>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {store.products.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-2xl" style={{ background: card }}>
              <div className="relative flex h-28 items-end p-3"
                style={{ background: `linear-gradient(135deg, hsl(${p.hue} 75% ${store.dark ? 32 : 72}%), hsl(${(p.hue + 50) % 360} 80% ${store.dark ? 20 : 58}%))` }}>
                <span className="text-[26px] font-black text-white/90">{p.name.charAt(0)}</span>
                {p.tag && <span className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[9px] font-bold text-white">{p.tag}</span>}
              </div>
              <div className="p-3">
                <div className="text-[12px] font-bold leading-snug">{p.name}</div>
                <div className="mt-0.5 text-[10px]" style={{ color: muted }}>{p.blurb} · ★ {p.rating}</div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="text-[13px] font-extrabold">
                    {inr(p.price)}{" "}
                    {p.compareAt && <span className="text-[10px] font-medium line-through" style={{ color: muted }}>{inr(p.compareAt)}</span>}
                  </div>
                  <button onClick={() => { setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 })); setCartOpen(true); }}
                    className="rounded-full px-3 py-1 text-[11px] font-bold text-white" style={{ background: store.accent }}>
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {store.sections.story && (
        <section className="mx-5 mb-8 rounded-3xl p-6 text-center" style={{ background: store.accent + "14" }}>
          <h2 className="text-[18px] font-extrabold">Our story</h2>
          <p className="mx-auto mt-2 max-w-sm text-[12px] leading-relaxed" style={{ color: muted }}>
            Started in a one-room studio, now shipping to 28 states. Every order is packed by hand and
            checked twice — because the first impression should feel personal, not mass-produced.
          </p>
        </section>
      )}

      {store.sections.testimonials && (
        <section className="px-5 pb-8">
          <h2 className="mb-3 text-[16px] font-extrabold">Customers say</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["Priya S., Mumbai", "Ordered Tuesday, delivered Thursday. Quality is honestly better than brands charging double."],
              ["Arjun M., Bengaluru", "COD made it easy to try. Second order already placed — this is my regular now."],
              ["Sneha R., Pune", "Support replied on WhatsApp in 10 minutes and exchanged my size free. Rare these days."],
            ].map(([name, text]) => (
              <figure key={name} className="rounded-2xl p-4" style={{ background: card }}>
                <div className="text-[12px]" style={{ color: store.accent }}>★★★★★</div>
                <blockquote className="mt-1.5 text-[12px] leading-relaxed">“{text}”</blockquote>
                <figcaption className="mt-2 text-[10px] font-bold" style={{ color: muted }}>{name}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {store.sections.newsletter && (
        <section className="mx-5 mb-8 rounded-3xl p-6 text-center text-white" style={{ background: store.accent }}>
          <h2 className="text-[18px] font-extrabold">Get 10% off your first order</h2>
          <p className="mt-1 text-[12px] text-white/85">One useful email a week. No spam, unsubscribe anytime.</p>
          <div className="mx-auto mt-4 flex max-w-xs overflow-hidden rounded-full bg-white p-1">
            <input placeholder="you@email.com" className="w-full px-3 text-[12px] text-black outline-none" />
            <button className="shrink-0 rounded-full bg-black px-4 py-1.5 text-[12px] font-bold text-white">Join</button>
          </div>
        </section>
      )}

      <footer className="px-5 py-6 text-center text-[10px]" style={{ color: muted, borderTop: `1px solid ${store.dark ? "#1e293b" : "#eee"}` }}>
        © 2026 {store.brand} · UPI, cards & COD · Ships across India in 2–5 days
      </footer>

      {cartOpen && (
        <div className="absolute inset-0 z-20 flex justify-end bg-black/40" onClick={() => setCartOpen(false)}>
          <aside className="flex h-full w-[280px] flex-col p-5" style={{ background: bg }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-extrabold">Your cart ({count})</h3>
              <button onClick={() => setCartOpen(false)} className="text-lg" style={{ color: muted }}>✕</button>
            </div>
            <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
              {count === 0 && <p className="text-[12px]" style={{ color: muted }}>Cart is empty — add a bestseller to see checkout.</p>}
              {store.products.filter((p) => cart[p.id]).map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-2 text-[12px]">
                  <div><div className="font-bold">{p.name}</div><div style={{ color: muted }}>{inr(p.price)} × {cart[p.id]}</div></div>
                  <div className="flex items-center gap-1.5">
                    <button className="h-6 w-6 rounded-full border" onClick={() => setCart((c) => ({ ...c, [p.id]: Math.max(0, c[p.id] - 1) }))}>−</button>
                    <span className="w-4 text-center font-bold">{cart[p.id]}</span>
                    <button className="h-6 w-6 rounded-full border" onClick={() => setCart((c) => ({ ...c, [p.id]: c[p.id] + 1 }))}>+</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t pt-4" style={{ borderColor: store.dark ? "#1e293b" : "#eee" }}>
              <div className="mb-1 flex justify-between text-[12px]" style={{ color: muted }}><span>Shipping</span><span>{total >= 999 || total === 0 ? "Free" : inr(79)}</span></div>
              <div className="mb-3 flex justify-between text-[14px] font-extrabold"><span>Total</span><span>{inr(total + (total > 0 && total < 999 ? 79 : 0))}</span></div>
              <button className="w-full rounded-full py-2.5 text-[13px] font-bold text-white" style={{ background: store.accent }}>
                Checkout with UPI / COD
              </button>
              <p className="mt-2 text-center text-[10px]" style={{ color: muted }}>Secure checkout powered by Shopify</p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
