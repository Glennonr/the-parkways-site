import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { connection } from "next/server";
import TrackList from "@/common/components/track-list";
import { listenLinks, merch } from "@/common/data/band";
import { release } from "@/common/data/epTracks";
import { getUpcomingShows } from "@/common/data/shows";
import PosterRibbon from "./poster-ribbon";

const photos = [
  "/gallery/Bowery Electric/Bowery.jpg",
  "/gallery/Ortlieb's/Ortliebs.webp",
  "/gallery/Other/X.jpeg",
  "/gallery/Kings Road/BeatlesRooftop.webp",
  "/gallery/Pianos/CenterShot.webp",
  "/gallery/Ortlieb's/BackToBack.webp",
];

export default async function Home() {
  await connection();
  const shows = getUpcomingShows();

  return (
    <main className="home-poster">
      <PosterRibbon />
      <div className="poster-shell">
        <section aria-labelledby="home-title" className="grid items-center gap-8 pt-9 md:grid-cols-[0.95fr_1.05fr] md:gap-12 md:pt-16 lg:gap-16">
          <div>
            <h1 id="home-title">
              <Image
                src="/circle_logo_current.png"
                alt="The Parkways"
                width={1226}
                height={1224}
                sizes="(max-width: 767px) 142px, (max-width: 1023px) 186px, 208px"
                className="h-auto w-[142px] max-w-full md:w-[186px] lg:w-[208px]"
              />
            </h1>
            <p className="mt-5 max-w-[29ch] text-2xl leading-tight tracking-normal md:text-3xl">
              South Jersey Rock and Roll, playing songs that we know you know
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/music#setlist" className="poster-button">See the setlist</Link>
              <Link href="/bookings" className="poster-button poster-button-yellow">Book the band</Link>
            </div>
          </div>

          <div className="relative mr-2 md:mr-3">
            <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 bg-secondary md:translate-x-3 md:translate-y-3" />
            <div className="relative aspect-[4/3] overflow-hidden border-2 border-[#263829] bg-[#263829]">
              <Image
                src="/gallery/Group.png"
                alt="The Parkways playing in front of a red stage curtain"
                fill
                preload
                sizes="(max-width: 767px) 90vw, (max-width: 1600px) 47vw, 640px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="poster-section mt-8 md:mt-12" aria-labelledby="home-shows">
          <div className="poster-section-heading">
            <h2 id="home-shows">Shows</h2>
            <Link href="/shows" className="poster-link">Show calendar <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          {shows.length === 0 ? (
            <p className="poster-copy">No upcoming dates.</p>
          ) : (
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
          )}
        </section>

        <section className="poster-section" aria-labelledby="home-music">
          <div className="grid items-start gap-6 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] md:gap-12">
            <div className="relative aspect-square w-full max-w-[24rem] overflow-hidden border border-[#263829]/50">
              <Image src={release.artwork} alt={`${release.title} cover`} fill sizes="(max-width: 767px) 90vw, 420px" className="object-cover" />
            </div>
            <div>
              <div className="poster-section-heading">
                <h2 id="home-music">{release.title}</h2>
                <Link href="/music" className="poster-link">More music <ArrowUpRight aria-hidden="true" /></Link>
              </div>
              <TrackList tracks={release.tracks} />
              <div className="mt-4 flex flex-wrap gap-4">
                {listenLinks.map(link => (
                  <a key={link.name} href={link.href} target="_blank" rel="noreferrer" className="poster-link">{link.name} <ArrowUpRight aria-hidden="true" /></a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="poster-section" aria-labelledby="home-photos">
          <div className="poster-section-heading">
            <h2 id="home-photos">Photos</h2>
            <Link href="/gallery" className="poster-link">Full gallery <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {photos.map(image => (
              <div key={image} className="relative aspect-[4/3] overflow-hidden border border-[#263829]/35">
                <Image src={image} alt="" fill sizes="(max-width: 767px) 46vw, 31vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>

        <div className="poster-crossover" aria-hidden="true" />

        <section className="poster-section" aria-labelledby="home-merch">
          <div className="poster-section-heading">
            <h2 id="home-merch">Merch</h2>
            <Link href="/merch" className="poster-link">Merch details <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {merch.map(item => (
              <li key={item.name} className="border border-[#263829]/35">
                <div className="relative aspect-square overflow-hidden bg-primary/16">
                  <Image src={item.image} alt={item.name} fill sizes="(max-width: 767px) 46vw, 31vw" className="object-contain" />
                </div>
                <div className="flex flex-wrap justify-between gap-x-3 border-t border-[#263829]/35 p-3">
                  <h3>{item.name}</h3>
                  <p className="text-sm">{item.price}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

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
