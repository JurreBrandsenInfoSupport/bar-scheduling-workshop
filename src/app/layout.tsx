import type { Metadata } from "next";

import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bar Manager 2000",
  description: "Staff & scheduling tool for De Laatste Ronde",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto max-w-5xl border-x border-[#999] bg-white">
          <SiteHeader />
          <main className="p-4">{children}</main>
          <footer className="border-t border-[#999] bg-[#ececec] px-3 py-2 text-[11px] text-[#666]">
            De Laatste Ronde &middot; internal tool &middot; data resets when the
            server restarts
          </footer>
        </div>
      </body>
    </html>
  );
}
