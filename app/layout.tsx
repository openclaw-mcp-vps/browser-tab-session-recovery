import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TabVault — Smart Browser Tab Session Recovery",
  description: "Automatically saves your browser tab sessions and recovers them smartly by project, time, or keyword. Never lose your work again.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c53d34d9-8ffa-45b3-8277-6c1926d4f92c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
