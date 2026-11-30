import type { Metadata } from "next";
import "./globals.css";
import PwaRegister from "@/components/PwaRegister";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL ?? "https://palmarisrepresentacoes.com.br"),
  title: {
    default: "Palmaris Soluções — Conectamos Indústria, Tecnologia e Soluções",
    template: "%s | Palmaris Soluções",
  },
  description:
    "Integração de soluções industriais, automação e parceiros especializados para desafios reais de operação. Conectamos empresas a alta performance.",
  keywords: [
    "Palmaris",
    "Palmaris Soluções",
    "automação industrial",
    "controle",
    "telemetria",
    "painéis elétricos",
    "monitoramento ambiental",
    "eficiência energética",
    "soluções industriais",
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Palmaris",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Palmaris Soluções",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-white text-neutral-900 antialiased">
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}
