import type { Metadata } from "next";
import Link from "next/link";
import { Image as ImageIcon } from "lucide-react";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";

export const metadata: Metadata = { title: "About", description: "Meet The Parkways, a Philadelphia rock and roll cover band with South Jersey roots." };

function PhotoPlaceholder({ label, className }: { label: string; className: string }) {
  return (
    <div className={`band-photo-placeholder ${className}`}>
      <ImageIcon aria-hidden="true" size={28} strokeWidth={1.5} />
      <span className="poster-copy">{label}</span>
    </div>
  );
}

export default function About() {
  return (
    <PosterPage title="About the band" construction="work-zone">
      <section id="band-story" aria-label="The Parkways" className="poster-section grid items-center gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
        <PhotoPlaceholder label="Band photo coming soon" className="aspect-[4/3] sm:aspect-[16/10]" />
        <div className="space-y-4">
          <p className="poster-copy band-bio">We’re a rock and roll cover band based in Philly with South Jersey roots. Our setlist is one of the few places where Springsteen, Taylor Swift and Pitbull all get along. You’ll hear classic rock, pop-punk, indie favorites and dance hits in the same night.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/music#setlist" className="poster-button">See the setlist</Link>
            <Link href="/bookings" className="poster-button poster-button-yellow">Book the band</Link>
          </div>
        </div>
      </section>
      <PosterSection id="band-members" title="Meet the band">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
          {[1, 2, 3].map(slot => (
            <PhotoPlaceholder key={slot} label="Member photo" className="aspect-[4/5] max-sm:last:col-span-2 max-sm:last:mx-auto max-sm:last:w-[calc(50%_-_0.5rem)]" />
          ))}
        </div>
      </PosterSection>
    </PosterPage>
  );
}
