import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "CRISP & STACK | Craft Smash-Burgers & Loaded Fries",
  description:
    "Razor-thin lacy smash patties, golden crinkle-cut loaded animal fries, and thick hand-spun custard shakes. Order online for instant pickup or blazing-hot delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-cream-100 text-ink antialiased selection:bg-cheddar selection:text-ink">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
