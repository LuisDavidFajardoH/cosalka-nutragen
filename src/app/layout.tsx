import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { LuxCursor } from "@/components/store/LuxCursor";
import { WhatsAppButton } from "@/components/store/WhatsAppButton";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cosalka — Nutragen | Cuidado nutragenético para pieles con descamación",
  description:
    "Crema corporal orgánica con tecnología nutragenética. Protocolo Doble Acción: Paso 1 Psoriasis Treatment (anti-picor) + Paso 2 Moisturizer, en formato clínico de 500 ml. Ayuda a eliminar escamas y reducir rojeces. Hecho en México.",
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-paper text-ink`}>
        {children}
        <WhatsAppButton />
        <LuxCursor />
        <Toaster />
      </body>
    </html>
  );
}
