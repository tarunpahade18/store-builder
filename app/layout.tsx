import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "StoreForge AI — Shopify store builder with built-in analytics", description: "Describe your store, get a sellable Shopify store with profit analytics built in." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
