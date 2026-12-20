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
    <PosterPage title="Hire us" intro="Send us your date, venue and a little about the event." construction="detour">
      <div className={`grid items-start gap-6 pb-6 md:gap-9 ${showForm ? "md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]" : ""}`}>
        <section aria-label="Booking contact and press kit" className={`poster-panel grid gap-5 p-4 md:p-6 ${showForm ? "" : "sm:grid-cols-[1.25fr_1fr]"}`}>
          <div>
            <h2 className="text-2xl">Contact</h2>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
              <a href={`mailto:${bookingEmail}`} className="poster-button">Email the band</a>
              <a href={bookingPhone.href} className="poster-link min-h-11">{bookingPhone.label}</a>
            </div>
          </div>
          <div className={`border-t border-[#263829]/30 pt-4 ${showForm ? "" : "sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0"}`}>
            <h2 className="text-2xl">For venues</h2>
            <div className="flex flex-wrap gap-x-4">
              <Link href="/EPK" className="poster-link min-h-11">View press kit</Link>
            </div>
          </div>
        </section>
        {showForm && <BookingForm />}
      </div>

      <PosterSection id="booking-questions" title="Booking questions">
        <div className="booking-questions divide-y divide-[#263829]/30 border-y border-[#263829]/30">
          <details>
            <summary>What types of events do you play?</summary>
            <p className="poster-copy">Bars, clubs, festivals and private events in the Philadelphia and South Jersey area. <Link href="/music#setlist" className="poster-link">See what we play.</Link></p>
          </details>
          <details>
            <summary>How much does it cost to book you?</summary>
            <p className="poster-copy">It depends on the date, location, length of the gig and sound requirements. Send us those details and we’ll get back to you with a quote.</p>
          </details>
          <details>
            <summary>How long can you play?</summary>
            <p className="poster-copy">We can work with shorter gigs and longer events. Tell us how much time you need covered and we’ll work out set lengths and breaks with you.</p>
          </details>
          <details>
            <summary>Do you bring your own sound equipment?</summary>
            <p className="poster-copy">Let us know if your venue has a PA, sound engineer or stage. We’ll confirm what equipment is needed when we discuss the booking.</p>
          </details>
          <details>
            <summary>Can we request specific songs?</summary>
            <p className="poster-copy">Absolutely. Send us your favorites from <Link href="/music#setlist" className="poster-link">our setlist</Link>. If there’s a song you’d like us to learn, ask us in advance and we’ll let you know if it’s possible.</p>
          </details>
          <details>
            <summary>How far in advance should I book?</summary>
            <p className="poster-copy">Reach out as soon as you have a date in mind. We’re happy to check availability for last-minute gigs, too.</p>
          </details>
        </div>
      </PosterSection>
    </PosterPage>
  );
}
