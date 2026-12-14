import type { Metadata } from "next";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";
import GalleryGrid from "./gallery-grid";

export const metadata: Metadata = { title: "Photos", description: "Photos of The Parkways on and offstage." };

export default function Gallery() {
  return (
    <PosterPage title="Photos">
      <PosterSection id="gallery" title="From the shows">
        <GalleryGrid />
      </PosterSection>
    </PosterPage>
  );
}
