import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";
import { getUpcomingShows } from "@/common/data/shows";
import { instagramUrl } from "@/common/data/band";

export const metadata: Metadata = { title: "Shows", description: "See where The Parkways are playing next." };

export default async function Shows() {
  await connection();
  const shows = getUpcomingShows();

  return (
    <PosterPage title="Shows" construction="cones">
      {shows.length === 0 ? (
        <div className="grid items-center gap-6 border-b border-[#263829]/30 pb-8 md:grid-cols-[1fr_auto] md:py-8">
          <div>
            <h2 className="poster-title">New dates coming soon</h2>
            <p className="poster-copy mt-2 mb-0">Follow us on <a href={instagramUrl} target="_blank" rel="noreferrer" className="poster-link">Instagram</a> for show announcements.</p>
          </div>
          <div className="border-t border-[#263829]/30 pt-4 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <p className="poster-copy mb-3">Want us at your venue?</p>
            <Link href="/bookings" className="poster-button poster-button-yellow">Book the band</Link>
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
