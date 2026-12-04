
import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/providers/theme-provider";
import { Toaster } from "sonner";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

export const metadata: Metadata = {
  
  title: "Nestora | Discover Exceptional Stays",
  description:
    "Discover beautiful vacation rentals, luxury villas and exceptional stays with Nestora.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className="antialiased">
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
          <Toaster
            position="top-right"
            richColors
            closeButton
            expand={false}
            duration={3500}
            theme="system"
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
