import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FLAMEBOX - Orcamento Vending Machine",
  description: "Projeto completo de vending machine de cerveja com verificacao biometrica e pagamento digital",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
