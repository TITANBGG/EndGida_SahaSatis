import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EndGıdaSaha",
  description: "Gaziantep saha satış noktaları, ürünler, ziyaretler ve günlük plan.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
