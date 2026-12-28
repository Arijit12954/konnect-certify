import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Konnect Certify — Powered by Campus Konnect",
  description: "Create, distribute and verify event certificates with Campus Konnect."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}