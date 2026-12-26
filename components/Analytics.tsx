"use client";
import { useMemo, useState } from "react";
import { StoreConfig, inr } from "@/lib/templates";

export default function Analytics({ store }: { store: StoreConfig }) {
  const [range, setRange] = useState<7 | 30>(30);
  const rows = useMemo(
    () => store.products.map((p) => {
      const units = Math.round(p.sold * (range / 30));
      const revenue = units * p.price;
      const profit = units * (p.price - p.cost) - Math.round(revenue * 0.18); // ads + shipping
      return { ...p, units, revenue, profit, margin: revenue ? (profit / revenue) * 100 : 0 };
    }).sort((a, b) => b.revenue - a.revenue),
    [store.products, range],
  );
  const revenue = rows.reduce((s, r) => s + r.revenue, 0);
  const profit = rows.reduce((s, r) => s + r.profit, 0);
  const orders = Math.round(rows.reduce((s, r) => s + r.units, 0) / 1.4);
  const aov = revenue / orders;
  const sessions = Math.round(orders / 0.024);
  const loser = [...rows].sort((a, b) => a.margin - b.margin)[0];
  const winner = rows[0];

  const series = useMemo(() => {
    const days = range;
    const base = revenue / days;
    return Array.from({ length: days }, (_, i) =>
      Math.round(base * (0.72 + 0.55 * Math.abs(Math.sin(i * 1.7)) + i / days * 0.35)),
    );
  }, [range, revenue]);
  const max = Math.max(...series);
  const points = series.map((v, i) => `${(i / (series.length - 1)) * 560},${150 - (v / max) * 130}`).join(" ");

  const kpis = [
    ["Revenue", inr(revenue), "+18.2% vs prev."],
    ["Orders", orders.toLocaleString("en-IN"), "+12.4% vs prev."],
    ["Conversion", "2.4%", sessions.toLocaleString("en-IN") + " sessions"],
    ["Avg. order value", inr(aov), "+5.1% vs prev."],
    ["Net profit*", inr(profit), ((profit / revenue) * 100).toFixed(1) + "% margin"],
  ];
  const traffic: [string, number][] = [
    ["Instagram / Meta ads", 46], ["Google search", 24], ["Direct / WhatsApp", 17],
    ["YouTube", 8], ["Affiliates", 5],
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#0a0a0a] p-5 text-zinc-100">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold tracking-tight">Analytics — {store.brand}</h2>
          <p className="text-xs text-zinc-500">Built in. No Triple Whale, no extra app, no spreadsheet.</p>
        </div>
        <div className="flex rounded-full border border-zinc-800 p-1">
          {([7, 30] as const).map((d) => (
            <button key={d} onClick={() => setRange(d)}
              className={`rounded-full px-3.5 py-1 text-xs font-bold ${range === d ? "bg-white text-black" : "text-zinc-400"}`}>
              {d} days
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {kpis.map(([label, value, sub]) => (
          <div key={label} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{label}</div>
            <div className="mt-1 text-xl font-extrabold tracking-tight">{value}</div>
            <div className="mt-0.5 text-[11px] font-medium text-emerald-400">{sub}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 lg:col-span-2">
          <div className="mb-2 flex justify-between text-xs"><span className="font-bold">Daily revenue</span><span className="text-zinc-500">peak {inr(max)}/day</span></div>
          <svg viewBox="0 0 560 160" className="w-full">
            <polygon points={`0,160 ${points} 560,160`} fill={store.accent} opacity="0.18" />
            <polyline points={points} fill="none" stroke={store.accent} strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
          <div className="flex justify-between text-[10px] text-zinc-600"><span>{range} days ago</span><span>today</span></div>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
          <div className="mb-3 text-xs font-bold">Traffic sources</div>
          {traffic.map(([name, pct]) => (
            <div key={name} className="mb-2.5">
              <div className="mb-1 flex justify-between text-[11px]"><span className="text-zinc-300">{name}</span><span className="font-bold">{pct}%</span></div>
              <div className="h-1.5 rounded-full bg-zinc-800">
                <div className="h-full rounded-full" style={{ width: pct + "%", background: store.accent }} />
              </div>
            </div>
          ))}
          <p className="mt-3 text-[11px] leading-relaxed text-zinc-500">Meta ads drive sales but eat margin. WhatsApp repeat buyers convert at 6.1% — cheapest channel you have.</p>
        </div>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-4 lg:col-span-2">
          <div className="mb-3 text-xs font-bold">Top products</div>
          <table className="w-full min-w-[520px] text-left text-xs">
            <thead><tr className="text-zinc-500">
              <th className="pb-2 font-semibold">Product</th><th className="pb-2 font-semibold">Units</th>
              <th className="pb-2 font-semibold">Revenue</th><th className="pb-2 font-semibold">Profit*</th><th className="pb-2 font-semibold">Margin</th>
            </tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-zinc-900">
                  <td className="py-2 pr-3 font-semibold">{r.name}</td>
                  <td className="py-2">{r.units.toLocaleString("en-IN")}</td>
                  <td className="py-2">{inr(r.revenue)}</td>
                  <td className={`py-2 font-bold ${r.profit < 0 ? "text-red-400" : "text-emerald-400"}`}>{inr(r.profit)}</td>
                  <td className="py-2">{r.margin.toFixed(0)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-[10px] text-zinc-600">*After product cost, ~18% ads + shipping. Demo data seeded from this store template.</p>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-red-900/60 bg-red-950/30 p-4">
            <div className="text-xs font-extrabold text-red-300">⚠ Insight: thin margin</div>
            <p className="mt-1 text-xs leading-relaxed text-zinc-300">
              <b>{loser.name}</b> makes only {loser.margin.toFixed(0)}% margin after ads.
              Raise price by ₹{Math.max(50, Math.round(loser.price * 0.12 / 50) * 50)} or bundle it with {winner.name} instead of advertising it alone.
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-900/60 bg-emerald-950/30 p-4">
            <div className="text-xs font-extrabold text-emerald-300">★ Insight: scale the winner</div>
            <p className="mt-1 text-xs leading-relaxed text-zinc-300">
              <b>{winner.name}</b> is {Math.round((winner.revenue / revenue) * 100)}% of revenue at {winner.margin.toFixed(0)}% margin.
              A subscribe-and-save offer here could lift repeat orders ~20%.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
            <div className="text-xs font-extrabold">Funnel</div>
            {[["Sessions", sessions], ["Added to cart", Math.round(sessions * 0.09)], ["Checkout started", Math.round(sessions * 0.045)], ["Orders", orders]].map(([l, v]) => (
              <div key={l as string} className="mt-2 flex justify-between text-xs"><span className="text-zinc-400">{l}</span><b>{(v as number).toLocaleString("en-IN")}</b></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
