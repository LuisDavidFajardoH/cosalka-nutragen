import { NextResponse } from "next/server";
import { CATALOG } from "@/lib/catalog-seed";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ products: CATALOG });
}
