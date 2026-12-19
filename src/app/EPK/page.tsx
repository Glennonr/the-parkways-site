import type { Metadata } from "next";
import Link from "next/link";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";
import { bookingEmail, bookingPhone } from "@/common/data/band";

export const metadata: Metadata = { title: "Press kit", description: "The Parkways band biography and booking information." };

export default function PressKit() {
  return (
    <PosterPage title="Press kit">
      <PosterSection id="band" title="The Parkways">
        <p className="poster-copy max-w-[60ch]">The Parkways are a South Jersey and Philly rock and roll cover band from Haddonfield, NJ. Our live set spans classic rock, pop-punk, indie, pop and dance hits, with familiar singalongs for bars, clubs, festivals and private events.</p>
        <Link href="/music#setlist" className="poster-button">See the setlist</Link>
      </PosterSection>
      <PosterSection id="contact" title="Booking and technical details">
        <p className="poster-copy">Contact the band for availability and current stage requirements.</p>
        <div className="flex flex-wrap gap-4">
          <a href={`mailto:${bookingEmail}`} className="poster-link break-all">{bookingEmail}</a>
          <a href={bookingPhone.href} className="poster-link">{bookingPhone.label}</a>
          <Link href="/bookings" className="poster-link">Booking</Link>
        </div>
      </PosterSection>
    </PosterPage>
  );
}
