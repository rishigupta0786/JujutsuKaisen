import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Jujutsu Kaisen Archive", template: "%s · Jujutsu Kaisen Archive" },
  description: "Every sorcerer and cursed spirit from Jujutsu Kaisen, in one place.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="bg-grain" aria-hidden />
        <Navbar />
        <main className="relative">{children}</main>
      </body>
    </html>
  );
}
