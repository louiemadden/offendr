import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OFFENDR — No Excuses. No Mercy.",
  description:
    "Stop making excuses. OFFENDR tells you straight how it is and gets you off your backside.",
  openGraph: {
    title: "OFFENDR — No Excuses. No Mercy.",
    description: "The brutally honest motivation app you didn't know you needed.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ background: "#000", color: "#fff" }}>
      <body style={{ minHeight: "100vh", background: "#000" }}>{children}</body>
    </html>
  );
}
