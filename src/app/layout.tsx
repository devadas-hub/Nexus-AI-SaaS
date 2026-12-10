import "../styles/globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Sentinel/AI | Explainable Threat Intelligence",
  description: "An academic cybersecurity capstone for explainable network threat scoring, telemetry analysis, and analyst workflows.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen bg-[#080b12] text-white antialiased">{children}</body>
    </html>
  );
}
