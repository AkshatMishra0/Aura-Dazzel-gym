import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURA DAZZLE FITNESS | Jabalpur",
  description:
    "AURA DAZZLE FITNESS in Jabalpur - premium training, elite coaches, and world-class facilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@300;400;500&family=Barlow+Condensed:wght@300;400;600;700;900&family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
