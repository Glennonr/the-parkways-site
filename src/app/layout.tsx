import type { Metadata } from "next";
import "./globals.css";
import Header from "@/common/components/layout/components/header";
import Footer from "@/common/components/layout/components/footer";

export const metadata: Metadata = {
  title: { default: "The Parkways | South Jersey", template: "%s | The Parkways" },
  description: "The Parkways are getting repaved. South Jersey rock and roll, playing songs that we know you know.",
  keywords: "The Parkways, The Parkways Band, Parkways, South Jersey, Rock Band, Live Music, Cover Band",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-display antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
