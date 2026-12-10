import "../styles/globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Nexus AI SaaS",
  description: "Next‑AI hybrid platform with premium branding and production‑ready features.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen bg-brand-900 text-white antialiased">{children}</body>
    </html>
  );
}
