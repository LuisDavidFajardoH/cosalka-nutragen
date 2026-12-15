import type { Metadata } from "next";
import { StoreProduct } from "@/components/store/StoreProduct";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `${slug.replace(/-/g, " ")} · Nutragen 500 ml — Cosalka`,
    description:
      "Ficha clínica del producto Nutragen: beneficios, ingredientes, modo de uso, envíos y garantía de 30 días. Formato 500 ml.",
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  return <StoreProduct slug={slug} />;
}
