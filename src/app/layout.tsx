import type { Metadata } from "next";
import "./globals.css";
import Header from "@/common/components/layout/components/header";
import Footer from "@/common/components/layout/components/footer";

export const metadata: Metadata = {
  title: { default: "The Parkways | South Jersey", template: "%s | The Parkways" },
  description: "The Parkways are a rock cover band from Haddonfield, New Jersey. See what we play and ask about a date.",
  keywords: "The Parkways, The Parkways Band, Parkways, South Jersey, Rock Band, Live Music, Cover Band, Original Music",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="font-display antialiased"
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
