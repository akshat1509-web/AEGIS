import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AEGIS – The Autonomous Digital Immune System",
  description:
    "A living cybersecurity twin that continuously models, analyzes, predicts, and defends your digital identity against real-world threats.",
  keywords: ["cybersecurity", "digital twin", "threat intelligence", "OSINT", "breach detection"],
  openGraph: {
    title: "AEGIS – The Autonomous Digital Immune System",
    description: "Real-time threat intelligence, breach detection, and AI-powered defense.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-aegis-bg text-aegis-text antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
