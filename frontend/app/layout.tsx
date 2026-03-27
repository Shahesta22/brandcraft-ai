import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-body' });
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "700", "900"], variable: '--font-heading' });

export const metadata: Metadata = {
  title: "BrandCraft - AI Branding Automation",
  description: "One-click generation of premium brand identities, landing pages, and social media campaigns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased text-slate-800`}>
        {children}
      </body>
    </html>
  );
}
