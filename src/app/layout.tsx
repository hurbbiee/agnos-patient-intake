import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AGNOS Patient Intake",
  description: "Realtime patient intake and staff monitoring",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
