import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Data Forge Intelligence | Dados, BI e Engenharia",
  description: "Projetos e soluções em Engenharia de Dados, Ciência de Dados e Business Intelligence.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
