import type { Metadata } from "next";
import "./globals.css";
import "./mobile.css";

export const metadata: Metadata = { title: "Veda AI | Assessment Review", description: "Intelligent answer-sheet review" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
