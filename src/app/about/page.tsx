import type { Metadata } from "next";
import Link from "next/link";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";

export const metadata: Metadata = { title: "About", description: "The Parkways are getting repaved. A South Jersey rock and roll cover band from Haddonfield, NJ." };

export default function About() {
  return (
    <PosterPage title="About the band" intro="The Parkways are getting repaved.">
      <PosterSection id="band-story" title="South Jersey rock and roll">
        <div className="max-w-[64ch] space-y-4">
          <p className="poster-copy">Based in Haddonfield, NJ, The Parkways play the songs you know by heart. Our sets bring together Springsteen, Blink-182, The Killers, Taylor Swift and Bruno Mars, with plenty of classic rock, pop-punk and dance-floor favorites.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/music#setlist" className="poster-button">See the setlist</Link>
            <Link href="/bookings" className="poster-button poster-button-yellow">Book the band</Link>
          </div>
        </div>
      </PosterSection>
    </PosterPage>
  );
}
