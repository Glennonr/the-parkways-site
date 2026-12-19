import type { Metadata } from "next";
import Link from "next/link";
import { PosterPage } from "@/common/components/layout/poster";

export const metadata: Metadata = { title: "Photos", description: "Photos from The Parkways’ live shows.", robots: { index: false } };

export default function Gallery() {
  return (
    <PosterPage title="Photos" intro="New photos coming soon.">
      <Link href="/shows" className="poster-button">See show dates</Link>
    </PosterPage>
  );
}
