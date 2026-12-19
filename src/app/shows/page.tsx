import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";
import { getUpcomingShows } from "@/common/data/shows";

export const metadata: Metadata = { title: "Shows", description: "See where The Parkways are playing next." };

export default async function Shows() {
  await connection();
  const shows = getUpcomingShows();

  return (
    <PosterPage title="Shows">
      {shows.length === 0 ? (
        <div className="poster-panel mb-10 px-5 py-7 md:px-8">
          <h2 className="poster-title">Upcoming shows</h2>
          <p className="poster-copy mt-2 mb-0">Date and venue coming soon.</p>
          <div className="mt-3 border-t border-[#263829]/30 pt-4">
            <p className="poster-copy">Want us at your venue? Send us a date.</p>
            <Link href="/bookings" className="poster-button poster-button-yellow mt-2">Contact for booking</Link>
          </div>
        </div>
      ) : (
        <PosterSection id="upcoming" title="Upcoming dates">
          <ul className="divide-y divide-[#263829]/30 border-b border-[#263829]/30">
            {shows.map(show => (
              <li key={show.id} className="grid gap-4 py-4 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:items-center">
                <div className="relative aspect-[3/2] w-32 overflow-hidden border border-[#263829]/30 sm:w-full">
                  <Image src={show.image} alt="" fill sizes="135px" className="object-cover" />
                </div>
                <div>
                  <time dateTime={show.day} className="poster-copy">{show.date}{show.time ? ` · ${show.time}` : ""}</time>
                  <h3 className="mt-1 text-2xl">{show.venue}</h3>
                  {show.location && <p className="poster-copy mb-0">{show.location}</p>}
                </div>
                {show.ticketLink ? (
                  <a href={show.ticketLink} target="_blank" rel="noreferrer" className="poster-button w-fit">Tickets</a>
                ) : <p className="poster-copy mb-0">Ticket info pending.</p>}
              </li>
            ))}
          </ul>
        </PosterSection>
      )}
    </PosterPage>
  );
}
