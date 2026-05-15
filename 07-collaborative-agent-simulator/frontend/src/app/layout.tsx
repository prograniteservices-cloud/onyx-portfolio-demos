import type { Metadata } from "next";
import "@fontsource/inter";
import "@fontsource/libre-baskerville";
import "./globals.css";

export const metadata: Metadata = {
  title: "Collaborative Agent Simulator | Onyx AI Studio",
  description: "A multi-agent team simulation orchestration interface.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
