import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { OrdersProvider } from "@/context/OrdersContext";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import Footer from "@/components/Footer";
import EntranceExperience from "@/components/EntranceExperience";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "LOWKEY | Clinical-Luxury Skincare",
  description:
    "Quietly effective, barrier-first clinical skincare formulated with transparent active percentages.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-obsidian font-sans">
        <AuthProvider>
          <OrdersProvider>
            <WishlistProvider>
              <CartProvider>
                <EntranceExperience />
                <Navbar />
                <CartDrawer />
                <AuthModal />
                <main className="flex-1">{children}</main>
                <Footer />
              </CartProvider>
            </WishlistProvider>
          </OrdersProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
