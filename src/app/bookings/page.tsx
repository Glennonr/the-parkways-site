import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";
import { bookingEmail, bookingPhone } from "@/common/data/band";
import { getBookingMailConfig } from "../api/book/booking-policy";
import BookingForm from "./booking-form";

export const metadata: Metadata = { title: "Booking", description: "Ask The Parkways about a date or contact the band directly." };

export default async function Bookings() {
  await connection();
  const showForm = Boolean(getBookingMailConfig(process.env));

  return (
    <PosterPage title="Hire the road crew" intro="Book The Parkways for a night of songs everyone knows. Tell us when and where you’re thinking.">
      <div className={`grid items-start gap-6 border-t border-[#263829]/35 py-6 md:gap-9 ${showForm ? "md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]" : ""}`}>
        <section aria-label="Booking contact and press kit" className="poster-panel space-y-5 p-4 md:p-6">
          <div>
            <h2 className="text-2xl">Contact</h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <a href={`mailto:${bookingEmail}`} className="poster-button">Email the band</a>
              <a href={bookingPhone.href} className="poster-link min-h-11">{bookingPhone.label}</a>
            </div>
          </div>
          <div className="border-t border-[#263829]/30 pt-4">
            <h2 className="text-2xl">For venues</h2>
            <div className="flex flex-wrap gap-x-4">
              <Link href="/EPK" className="poster-link min-h-11">View press kit</Link>
            </div>
          </div>
        </section>
        {showForm && <BookingForm />}
      </div>

      <PosterSection id="booking-questions" title="Booking questions">
        <div className="divide-y divide-[#263829]/30 border-y border-[#263829]/30">
          <details className="py-3">
            <summary className="cursor-pointer">What do you play?</summary>
            <p className="poster-copy mt-2">We play classic rock, pop-punk, indie, pop and dance hits that people know and love. <Link href="/music#setlist" className="poster-link">See the setlist.</Link></p>
          </details>
          <details className="py-3">
            <summary className="cursor-pointer">How far ahead should I book?</summary>
            <p className="poster-copy mt-2">Four to six weeks is good for a bar gig. For a private event or festival, two to three months helps. If it’s sooner, ask us anyway.</p>
          </details>
          <details className="py-3">
            <summary className="cursor-pointer">How long do you play?</summary>
            <p className="poster-copy mt-2">We can discuss one-hour gigs and longer sets. Tell us how much time you need covered.</p>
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
