import type { Metadata } from "next";
import { PosterPage } from "@/common/components/layout/poster";

export const metadata: Metadata = { title: "Merch", description: "The Parkways merch.", robots: { index: false } };

export default function Merch() {
  return <PosterPage title="Merch" intro="Merch details coming soon.">{null}</PosterPage>;
}
