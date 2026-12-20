import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { connection } from "next/server";
import { getFeaturedSongs } from "@/common/data/coverSongs";
import { getUpcomingShows } from "@/common/data/shows";
import PosterRibbon from "./poster-ribbon";
import RotatingTagline from "./rotating-tagline";

export default async function Home() {
  await connection();
  const shows = getUpcomingShows();
  const featuredSongs = getFeaturedSongs();

  return (
    <main className="home-poster">
      <PosterRibbon />
      <div className="poster-shell">
        <section aria-labelledby="home-title" className="grid items-center gap-6 pt-6 md:grid-cols-[0.95fr_1.05fr] md:gap-12 md:pt-16 lg:gap-16">
          <div>
            <h1 id="home-title" className="sr-only md:not-sr-only">
              <span className="sr-only md:hidden">The Parkways</span>
              <Image
                src="/circle_logo_current.png"
                alt="The Parkways"
                width={1226}
                height={1224}
                sizes="(max-width: 1023px) 186px, 208px"
                className="hidden h-auto max-w-full md:block md:w-[186px] lg:w-[208px]"
              />
            </h1>
            <p className="max-w-[28ch] text-3xl leading-tight tracking-normal md:mt-5 md:text-4xl">
              The Parkways are getting repaved.
            </p>
            <RotatingTagline />
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/music#setlist" className="poster-button">See the setlist</Link>
              <Link href="/bookings" className="poster-button poster-button-yellow">Book the band</Link>
            </div>
          </div>
          <div className="order-first flex justify-center md:order-none">
            <div role="img" aria-label="Road Work Ahead, Expect Noise" className="roadwork-sign w-full max-w-[15rem] md:max-w-[21rem] lg:max-w-[22rem]">
              <span aria-hidden="true" className="roadwork-sign-bolt roadwork-sign-bolt-top" />
              <p aria-hidden="true">ROAD WORK<br />AHEAD<br />EXPECT NOISE</p>
              <span aria-hidden="true" className="roadwork-sign-bolt roadwork-sign-bolt-bottom" />
            </div>
          </div>
        </section>

        {shows.length > 0 && <section className="poster-section mt-8 md:mt-12" aria-labelledby="home-shows">
          <div className="poster-section-heading">
            <h2 id="home-shows">Shows</h2>
            <Link href="/shows" className="poster-link">Show calendar <ArrowUpRight aria-hidden="true" /></Link>
          </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {shows.map(show => (
                <li key={show.id} className="border border-[#263829]/35">
                  <div className="relative aspect-video overflow-hidden">
                    <Image src={show.image} alt="" fill sizes="(max-width: 639px) 90vw, 32vw" className="object-cover" />
                  </div>
                  <div className="space-y-2 p-4">
                    <p className="poster-copy">{show.date}{show.time ? ` · ${show.time}` : ""}</p>
                    <h3 className="text-2xl">{show.venue}</h3>
                    {show.location && <p className="poster-copy">{show.location}</p>}
                    {show.ticketLink ? (
                      <a href={show.ticketLink} target="_blank" rel="noopener noreferrer" className="poster-link">
                        Tickets <ArrowUpRight aria-hidden="true" />
                      </a>
                    ) : <p className="poster-copy">Ticket info pending.</p>}
                  </div>
                </li>
              ))}
            </ul>
        </section>}

        <section className={`poster-section${shows.length === 0 ? " mt-8 md:mt-12" : ""}`} aria-labelledby="home-music">
          <div className="poster-section-heading">
            <h2 id="home-music">The setlist</h2>
            <Link href="/music#setlist" className="poster-link">Full setlist <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <ul className="grid gap-x-9 md:grid-cols-2" aria-label="Featured cover songs">
            {featuredSongs.map(song => {
              const [title, artist] = song.split(" - ");
              return (
                <li key={song} className="poster-copy flex flex-wrap justify-between gap-x-3 border-b border-[#263829]/20 py-3">
                  <span>{title}</span><span className="ml-auto text-right text-[#445844]">{artist}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="poster-crossover" aria-hidden="true" />

        <section className="poster-section" aria-labelledby="home-bookings">
          <div className="flex flex-wrap items-center justify-between gap-4 border border-[#263829] bg-primary/30 p-5 md:px-8 md:py-6">
            <div>
              <h2 id="home-bookings" className="poster-title">Booking</h2>
              <p className="poster-copy mt-2">Send us the date and venue.</p>
            </div>
            <Link href="/bookings" className="poster-button poster-button-yellow">Contact the band</Link>
          </div>
        </section>

        <div className="poster-roadbed" aria-hidden="true" />
      </div>
    </main>
  );
}
