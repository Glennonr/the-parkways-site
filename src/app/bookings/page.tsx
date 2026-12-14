import type { Metadata } from "next";
import Link from "next/link";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";
import { bookingEmail, bookingPhone } from "@/common/data/band";
import BookingForm from "./booking-form";

export const metadata: Metadata = { title: "Booking", description: "Ask The Parkways about a date or contact the band directly." };

export default function Bookings() {
  return (
    <PosterPage title="Book the band" intro="Tell us when and where you’re thinking.">
      <div className="grid items-start gap-6 border-t border-[#263829]/35 py-6 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] md:gap-9">
        <BookingForm />
        <aside aria-label="Booking contact and press kit" className="poster-panel space-y-5 p-4 md:p-6">
          <div>
            <h2 className="text-2xl">Contact</h2>
            <a href={`mailto:${bookingEmail}`} className="poster-link mt-2 break-all">{bookingEmail}</a>
            <br />
            <a href={bookingPhone.href} className="poster-link mt-2">{bookingPhone.label}</a>
          </div>
          <div className="border-t border-[#263829]/30 pt-4">
            <h2 className="text-2xl">For venues</h2>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
              <Link href="/EPK" className="poster-link">View press kit</Link>
              <a href="/EPK.pdf" download className="poster-link">Download press kit PDF</a>
            </div>
          </div>
        </aside>
      </div>

      <PosterSection id="booking-questions" title="Booking questions">
        <div className="divide-y divide-[#263829]/30 border-y border-[#263829]/30">
          <details className="py-3">
            <summary className="cursor-pointer">What do you play?</summary>
            <p className="poster-copy mt-2">Mostly covers, with a few of our own songs mixed in. <Link href="/music#setlist" className="poster-link">See the setlist.</Link></p>
          </details>
          <details className="py-3">
            <summary className="cursor-pointer">How far ahead should I book?</summary>
            <p className="poster-copy mt-2">Four to six weeks is good for a bar gig. For a private event or festival, two to three months helps. If it’s sooner, ask us anyway.</p>
          </details>
          <details className="py-3">
            <summary className="cursor-pointer">How long do you play?</summary>
            <p className="poster-copy mt-2">We’ve played one-hour gigs and three-hour shows. Tell us how much time you need covered.</p>
          </details>
          <details className="py-3">
            <summary className="cursor-pointer">Can you learn a song for our event?</summary>
            <p className="poster-copy mt-2">For private events, we can learn a song or two with advance notice. Send your requests when you book.</p>
          </details>
        </div>
      </PosterSection>
    </PosterPage>
  );
}
