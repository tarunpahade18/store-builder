"use client";
import { useEffect, useRef, useState } from "react";
import { ACCENTS, StoreConfig, TEMPLATES, cloneStore } from "@/lib/templates";
import StorePreview from "@/components/StorePreview";
import Analytics from "@/components/Analytics";
import Publish from "@/components/Publish";

type Msg = { role: "user" | "ai"; text: string };
type Version = { label: string; store: StoreConfig };
type Tab = "preview" | "analytics" | "publish";

const CHIPS: [string, string][] = [
  ["fashion", "Streetwear fashion store"],
  ["skincare", "Skincare brand for Indian skin"],
  ["electronics", "Budget electronics & audio"],
  ["food", "Spices & healthy snacks D2C"],
];

const GEN_STEPS = [
  "Reading your prompt…",
  "Picking brand, colours & typography…",
  "Writing hero copy that sells…",
  "Adding products with prices & margins…",
  "Wiring cart, UPI & COD checkout…",
  "Turning on built-in analytics…",
];

function detectTemplate(prompt: string): string {
  const p = prompt.toLowerCase();
  if (/skin|serum|beauty|cosmetic|sunscreen|glow/.test(p)) return "skincare";
  if (/electronic|earbud|gadget|audio|charger|phone|watch/.test(p)) return "electronics";
  if (/food|spice|snack|masala|grocery|tea|coffee/.test(p)) return "food";
  return "fashion";
}

export default function Home() {
  const [phase, setPhase] = useState<"home" | "generating" | "editor">("home");
  const [prompt, setPrompt] = useState("");
  const [genStep, setGenStep] = useState(0);
  const [store, setStore] = useState<StoreConfig>(() => cloneStore(TEMPLATES.fashion));
  const [tab, setTab] = useState<Tab>("preview");
  const [chat, setChat] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [versions, setVersions] = useState<Version[]>([]);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const chatEnd = useRef<HTMLDivElement>(null);

  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: "smooth" }); }, [chat]);

  const generate = (text: string, templateKey?: string) => {
    const key = templateKey || detectTemplate(text);
    const base = cloneStore(TEMPLATES[key]);
    // pull a brand name out of the prompt if they gave one: "called X" / "named X"
    const m = text.match(/(?:called|named)\s+["']?([A-Za-z0-9& ]{2,24})/i);
    if (m) base.brand = m[1].trim();
    setStore(base);
    setPhase("generating");
    setGenStep(0);
    GEN_STEPS.forEach((_, i) => setTimeout(() => setGenStep(i + 1), 420 * (i + 1)));
    setTimeout(() => {
      setPhase("editor");
      setTab("preview");
      setVersions([{ label: "v1 · Generated store", store: cloneStore(base) }]);
      setChat([
        { role: "user", text: text || CHIPS.find(([k]) => k === key)?.[1] || "Build my store" },
        { role: "ai", text: `Done — ${base.brand} is live in preview with ${base.products.length} products, cart, COD/UPI checkout and analytics switched on. Try: “make it pink”, “headline: Sale ends tonight”, “add testimonials”, “dark mode”.` },
      ]);
    }, 420 * GEN_STEPS.length + 350);
  };

  const applyEdit = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const lower = text.toLowerCase();
    const next = cloneStore(store);
    let reply = "";
    let label = "";

    const colorName = Object.keys(ACCENTS).find((c) => lower.includes(c));
    const headlineMatch = text.match(/headline[:\s]+["']?(.+?)["']?$/i);

    if (headlineMatch) {
      next.headline = headlineMatch[1].trim();
      label = "New headline";
      reply = `Headline updated to “${next.headline}”.`;
    } else if (colorName && /(colour|color|make|change|theme|accent)/.test(lower)) {
      next.accent = ACCENTS[colorName];
      next.accentName = colorName;
      label = `Accent → ${colorName}`;
      reply = `Accent colour is now ${colorName} across buttons, banner and analytics charts.`;
    } else if (/dark/.test(lower)) {
      next.dark = true; label = "Dark mode";
      reply = "Dark mode on. Product cards and header flipped too.";
    } else if (/light/.test(lower)) {
      next.dark = false; label = "Light mode";
      reply = "Back to light mode.";
    } else if (/testimonial|review/.test(lower)) {
      next.sections.testimonials = !/remove|hide/.test(lower);
      label = next.sections.testimonials ? "Added testimonials" : "Removed testimonials";
      reply = next.sections.testimonials ? "Testimonials section added below products." : "Testimonials removed.";
    } else if (/newsletter|email|discount popup/.test(lower)) {
      next.sections.newsletter = !/remove|hide/.test(lower);
      label = next.sections.newsletter ? "Added newsletter" : "Removed newsletter";
      reply = next.sections.newsletter ? "Newsletter block added — 10% off first order." : "Newsletter removed.";
    } else if (/story|about/.test(lower)) {
      next.sections.story = !/remove|hide/.test(lower);
      label = next.sections.story ? "Added brand story" : "Removed brand story";
      reply = next.sections.story ? "Brand story section added." : "Story section removed.";
    } else if (/banner|announcement|sale|offer/.test(lower)) {
      const sale = text.match(/(?:banner|announcement)[:\s]+["']?(.+?)["']?$/i);
      next.banner = /remove|hide/.test(lower) ? null : sale ? sale[1].trim() : "Sale live — up to 50% off, today only";
      label = next.banner ? "Updated banner" : "Removed banner";
      reply = next.banner ? `Top banner now says “${next.banner}”.` : "Banner removed.";
    } else if (/brand|name/.test(lower)) {
      const m = text.match(/(?:to|called|named)\s+["']?([A-Za-z0-9& ]{2,24})/i);
      if (m) { next.brand = m[1].trim(); label = "Renamed brand"; reply = `Brand renamed to ${next.brand} everywhere.`; }
    }
    if (!label) {
      reply = "I can change colours (pink/blue/green/orange…), headline (“headline: …”), dark/light mode, banner text, brand name, and add/remove testimonials, newsletter or story sections. Try one.";
      setChat((c) => [...c, { role: "user", text }, { role: "ai", text: reply }]);
      setInput("");
      return;
    }
    setStore(next);
    setVersions((v) => [...v, { label: `v${v.length + 1} · ${label}`, store: cloneStore(next) }]);
    setChat((c) => [...c, { role: "user", text }, { role: "ai", text: reply }]);
    setInput("");
    setTab("preview");
  };

  if (phase !== "editor") {
    return (
      <main className="flex min-h-screen flex-col bg-black text-white">
        <header className="flex items-center justify-between px-5 py-4">
          <div className="text-[15px] font-extrabold tracking-tight">StoreForge<span className="text-emerald-400"> AI</span></div>
          <div className="hidden gap-5 text-xs text-zinc-400 sm:flex"><span>Templates</span><span>Pricing ₹999/mo</span><span>Analytics</span></div>
          <button className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-black">Sign in</button>
        </header>

        <section className="flex flex-1 flex-col items-center justify-center px-5 pb-16">
          <div className="mb-4 rounded-full border border-zinc-800 px-3 py-1 text-[11px] font-semibold text-zinc-400">
            Shopify store builder · analytics built in
          </div>
          <h1 className="max-w-2xl text-center text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
            What store do you<br />want to build?
          </h1>
          <p className="mt-3 max-w-md text-center text-sm text-zinc-400">
            Describe it. Get a sellable Shopify store with products, checkout and profit analytics — no designer, no extra apps.
          </p>

          <div className="mt-8 w-full max-w-2xl rounded-3xl border border-zinc-800 bg-zinc-950 p-3 shadow-2xl">
            <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3}
              placeholder="A skincare brand called GlowKaro for oily Indian skin, pink theme, serums under ₹999…"
              className="w-full resize-none bg-transparent px-2 pt-1 text-[15px] outline-none placeholder:text-zinc-600"
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); generate(prompt); } }} />
            <div className="flex items-center justify-between px-1 pb-1">
              <span className="text-[11px] text-zinc-600">Enter to generate · Liquid theme export included</span>
              <button onClick={() => generate(prompt)} disabled={phase === "generating"}
                className="rounded-full bg-white px-5 py-2 text-sm font-extrabold text-black disabled:opacity-50">
                {phase === "generating" ? "Building…" : "Generate store ↑"}
              </button>
            </div>
          </div>

          {phase === "generating" ? (
            <div className="mt-6 w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
              {GEN_STEPS.map((s, i) => (
                <div key={s} className={`flex items-center gap-2.5 py-1.5 text-sm ${i < genStep ? "text-zinc-100" : "text-zinc-600"}`}>
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${i < genStep ? "bg-emerald-500 text-black" : "border border-zinc-700"}`}>
                    {i < genStep ? "✓" : i + 1}
                  </span>{s}
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {CHIPS.map(([key, label]) => (
                <button key={key} onClick={() => generate(label, key)}
                  className="rounded-full border border-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-zinc-500 hover:text-white">
                  {label}
                </button>
              ))}
            </div>
          )}

          <div className="mt-12 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
            {[
              ["Prompt → store", "Brand, copy, products, cart and COD/UPI checkout generated in seconds. Edit by chatting, like v0."],
              ["Analytics built in", "Revenue, profit per product, traffic and insights — the stuff sellers normally pay Triple Whale for."],
              ["Real Shopify output", "Compiles to a Liquid theme and pushes as a draft. Works on any Shopify plan, rollback included."],
            ].map(([t, b]) => (
              <div key={t} className="rounded-2xl border border-zinc-900 bg-zinc-950 p-4">
                <div className="text-sm font-extrabold">{t}</div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500">{b}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex h-screen flex-col bg-black text-white">
      <header className="flex flex-wrap items-center gap-3 border-b border-zinc-900 px-4 py-2.5">
        <button onClick={() => setPhase("home")} className="text-sm font-extrabold">StoreForge<span className="text-emerald-400"> AI</span></button>
        <span className="text-zinc-700">/</span>
        <span className="text-sm font-semibold text-zinc-300">{store.brand}</span>
        <span className="rounded-full bg-zinc-900 px-2 py-0.5 text-[10px] font-bold text-zinc-400">Draft</span>
        <div className="mx-auto flex rounded-full border border-zinc-800 p-1">
          {(["preview", "analytics", "publish"] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold capitalize ${tab === t ? "bg-white text-black" : "text-zinc-400"}`}>
              {t === "preview" ? "Store preview" : t}
            </button>
          ))}
        </div>
        {tab === "preview" && (
          <div className="flex rounded-full border border-zinc-800 p-1">
            {(["desktop", "mobile"] as const).map((d) => (
              <button key={d} onClick={() => setDevice(d)}
                className={`rounded-full px-3 py-1 text-[11px] font-bold capitalize ${device === d ? "bg-zinc-800 text-white" : "text-zinc-500"}`}>{d}</button>
            ))}
          </div>
        )}
        <button onClick={() => setTab("publish")} className="rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-extrabold text-black">
          Publish to Shopify
        </button>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="flex w-[320px] shrink-0 flex-col border-r border-zinc-900 max-md:hidden">
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {chat.map((m, i) => (
              <div key={i} className={m.role === "user" ? "ml-8 rounded-2xl rounded-br-md bg-zinc-800 p-3 text-[13px] leading-relaxed" : "mr-4 text-[13px] leading-relaxed text-zinc-300"}>
                {m.role === "ai" && <div className="mb-1 text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">StoreForge</div>}
                {m.text}
              </div>
            ))}
            <div ref={chatEnd} />
          </div>
          <div className="flex flex-wrap gap-1.5 px-4 pb-2">
            {["Make it pink", "Dark mode", "Add testimonials", "Banner: Sale ends tonight", "Headline: New drop just landed"].map((q) => (
              <button key={q} onClick={() => applyEdit(q)}
                className="rounded-full border border-zinc-800 px-2.5 py-1 text-[10px] font-semibold text-zinc-400 hover:border-zinc-500 hover:text-white">{q}</button>
            ))}
          </div>
          <div className="p-3">
            <div className="flex items-end gap-2 rounded-2xl border border-zinc-800 bg-zinc-950 p-2">
              <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={2}
                placeholder="Ask for a change… e.g. make it green"
                className="w-full resize-none bg-transparent px-1.5 text-[13px] outline-none placeholder:text-zinc-600"
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); applyEdit(input); } }} />
              <button onClick={() => applyEdit(input)} className="shrink-0 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-black">↑</button>
            </div>
          </div>
          <div className="border-t border-zinc-900 p-3">
            <div className="mb-2 text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Version history</div>
            <div className="max-h-28 space-y-1 overflow-y-auto">
              {[...versions].reverse().map((v, i) => (
                <button key={v.label + i} onClick={() => { setStore(cloneStore(v.store)); setTab("preview"); }}
                  className="block w-full rounded-lg px-2 py-1.5 text-left text-[11px] font-medium text-zinc-400 hover:bg-zinc-900 hover:text-white">
                  {v.label} <span className="text-zinc-600">· restore</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section className="min-w-0 flex-1 bg-zinc-950 p-3 sm:p-5">
          <div className={`mx-auto h-full overflow-hidden rounded-2xl border border-zinc-800 shadow-2xl transition-all ${tab === "preview" && device === "mobile" ? "max-w-[390px]" : "max-w-none"}`}>
            {tab === "preview" && <StorePreview store={store} />}
            {tab === "analytics" && <Analytics store={store} />}
            {tab === "publish" && <Publish store={store} />}
          </div>
        </section>
      </div>

      <div className="border-t border-zinc-900 p-3 md:hidden">
        <div className="flex gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask for a change…"
            className="w-full rounded-full border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm outline-none"
            onKeyDown={(e) => { if (e.key === "Enter") applyEdit(input); }} />
          <button onClick={() => applyEdit(input)} className="shrink-0 rounded-full bg-white px-4 text-sm font-extrabold text-black">↑</button>
        </div>
      </div>
    </main>
  );
}
