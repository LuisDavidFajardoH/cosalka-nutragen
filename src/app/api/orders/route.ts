import { NextResponse } from "next/server";
import { CATALOG } from "@/lib/catalog-seed";

export const dynamic = "force-dynamic";

// In-memory counter: resets when the server restarts. Swap for a database
// (and a real payment gateway) before taking real orders.
let orderCount = 0;

export function GET() {
  return NextResponse.json({ orderCount });
}

export async function POST(req: Request) {
  let body: { items?: Array<{ slug?: unknown; qty?: unknown }> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const items = Array.isArray(body.items) ? body.items : [];
  let total = 0;
  let lines = 0;
  for (const item of items) {
    const product = CATALOG.find((p) => p.slug === item.slug);
    const qty = Math.min(12, Math.max(0, Math.floor(Number(item.qty) || 0)));
    if (!product || qty === 0) continue;
    total += product.price * qty;
    lines += 1;
  }
  if (lines === 0) {
    return NextResponse.json({ ok: false, error: "empty_cart" }, { status: 400 });
  }

  orderCount += 1;
  const orderId = `CSK-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  return NextResponse.json({ ok: true, orderId, total, currency: "MXN" });
}
