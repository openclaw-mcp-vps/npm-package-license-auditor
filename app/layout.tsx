import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LicenseAudit — npm Dependency License Compliance",
  description: "Audit npm dependencies for license conflicts. Detect GPL violations, generate compliance reports, and protect your commercial project."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4be70c3d-9e3c-4281-850d-3881111257eb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
