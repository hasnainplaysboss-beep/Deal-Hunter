import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DealHunter AI — Find it cheaper",
  description: "Compare second-hand listings and find your next great deal."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
