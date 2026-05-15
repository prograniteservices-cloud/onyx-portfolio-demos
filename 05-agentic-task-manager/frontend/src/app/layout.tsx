import type { Metadata } from "next";
import { Inter, Libre_Baskerville, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const libreBaskerville = Libre_Baskerville({ 
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-serif" 
});

export const metadata: Metadata = {
  title: "Onyx OS | System Synthesis",
  description: "High-end agentic task management system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${plusJakarta.variable} ${libreBaskerville.variable} ${inter.variable} font-sans antialiased bg-onyx-paper text-onyx-stone h-full overflow-hidden`}>
        {children}
      </body>
    </html>
  );
}
