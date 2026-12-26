# StoreForge AI — Shopify store builder prototype

v0-style AI Shopify store builder with analytics built in. Next.js (App Router) + TypeScript + Tailwind.

## Run
```bash
npm install
npm run dev
# open http://localhost:3000
```

## What's inside
- **Prompt home (v0-style):** describe a store or tap a template chip (fashion / skincare / electronics / food). Simulated generation steps, then a live store preview. Brand name is picked up from "called X" in the prompt.
- **Live store preview:** announcement banner, hero, product grid, testimonials / story / newsletter sections, working cart drawer with quantities, shipping logic and UPI/COD checkout button. Desktop/mobile toggle.
- **Chat iterations:** "make it pink", "dark mode", "headline: Sale ends tonight", "add testimonials", "banner: …", "rename brand to …" — each edit creates a restorable version in version history.
- **Built-in analytics:** revenue, orders, conversion, AOV, net profit, daily-revenue SVG chart (7/30 days), traffic sources, top-products table with margin, funnel, and insights (thin-margin product warning, scale-the-winner). Demo data derived from the template's products/costs.
- **Publish panel:** explains the real architecture — Next.js builder compiles to a **Liquid theme** pushed via Shopify Admin API as a draft theme (mock connect flow), plus a downloadable sample `.liquid` section generated from your current design. Notes why Liquid over Hydrogen for first-time sellers.

## Prototype vs real
- Generation is simulated with 4 seeded templates (keyword-matched from the prompt); real version calls an LLM.
- Shopify connect/publish is mocked; no store is touched. Liquid download is a real generated file.
- Analytics numbers are demo data computed from seeded product costs/sales, labelled in the UI.
