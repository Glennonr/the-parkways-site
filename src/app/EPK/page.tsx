import type { Metadata } from "next";
import Link from "next/link";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";
import { bookingEmail, bookingPhone } from "@/common/data/band";

export const metadata: Metadata = { title: "Press kit", description: "The Parkways band biography and booking information." };

export default function PressKit() {
  return (
    <PosterPage title="Press kit" construction="centerline">
      <div className="press-kit-grid grid items-start gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
        <PosterSection id="band" title="The Parkways">
          <p className="poster-copy max-w-[60ch]">The Parkways are a Philadelphia rock and roll cover band with South Jersey roots. Our live set spans classic rock, pop-punk, indie favorites and dance hits, with familiar singalongs for bars, clubs, festivals and private events.</p>
          <Link href="/music#setlist" className="poster-button">See the setlist</Link>
        </PosterSection>
        <section id="contact" aria-labelledby="press-contact-heading" className="poster-panel scroll-mt-24 p-5 md:p-6">
          <h2 id="press-contact-heading" className="poster-title">Booking and technical details</h2>
          <p className="poster-copy mt-3">Contact the band for availability and current stage requirements.</p>
          <div className="flex flex-col items-start gap-2">
            <a href={`mailto:${bookingEmail}`} className="poster-link break-all">{bookingEmail}</a>
            <a href={bookingPhone.href} className="poster-link">{bookingPhone.label}</a>
            <Link href="/bookings" className="poster-button poster-button-yellow mt-2">Booking</Link>
          </div>
        </section>
      </div>
    </PosterPage>
  );
}
