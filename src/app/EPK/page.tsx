import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";
import TrackList from "@/common/components/track-list";
import VideoList from "@/common/components/video-list";
import { pressTracks, release } from "@/common/data/epTracks";
import { bookingEmail, bookingPhone } from "@/common/data/band";

export const metadata: Metadata = { title: "Press kit", description: "The Parkways press photos, live video, stage plot and booking information." };

const videos = [
  { title: "Take Me Out", href: "https://drive.google.com/file/d/1ZT-KYzJhwCZnovBF-x6cTePsf17y058f/view", embed: "https://drive.google.com/file/d/1ZT-KYzJhwCZnovBF-x6cTePsf17y058f/preview" },
  { title: "Beach Boy", href: "https://www.youtube.com/watch?v=Cwyavufm07Y", embed: "https://www.youtube-nocookie.com/embed/Cwyavufm07Y" },
  { title: "Dancing in the Dark", href: "https://drive.google.com/file/d/11dHE4k8bzHBRkdXKvB8fpyXznj_9e6Ww/view", embed: "https://drive.google.com/file/d/11dHE4k8bzHBRkdXKvB8fpyXznj_9e6Ww/preview" },
];

const pressPhotos = [1, 2, 3, 4].map(number => ({ number, src: `/gallery/Promotional photo ${number}.jpeg` }));

export default function PressKit() {
  return (
    <PosterPage title="Press kit">
      <div className="poster-panel mb-5 grid gap-5 p-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-6">
        <div>
          <p className="poster-copy mb-2">Four friends from Haddonfield, NJ. Our set is mostly covers. We put out our first EP, <cite>{release.title}</cite>, in {release.published}.</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <a href={`mailto:${bookingEmail}`} className="poster-link break-all">{bookingEmail}</a>
            <a href={bookingPhone.href} className="poster-link">{bookingPhone.label}</a>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/bookings" className="poster-button">Booking</Link>
          <a href="/EPK.pdf" download className="poster-button poster-button-yellow">Press kit PDF</a>
        </div>
      </div>

      <PosterSection id="stage" title="Stage setup" action={<a href="/Stage%20Plot.pdf" download className="poster-link">Download stage plot</a>}>
        <dl className="poster-copy grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] [&>dt]:border-b [&>dd]:border-b [&>*]:border-[#263829]/25 [&>*]:py-2">
          <dt>Vocals</dt><dd>Two vocal mics</dd>
          <dt>Two guitars</dt><dd>Amp mics</dd>
          <dt>Bass</dt><dd>DI box preferred</dd>
          <dt>Drums</dt><dd>Kick, snare and overheads</dd>
        </dl>
      </PosterSection>

      <PosterSection id="press-videos" title="Live videos">
        <VideoList videos={videos} />
      </PosterSection>

      <PosterSection id="press-photos" title="Press photos">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {pressPhotos.map(photo => (
            <li key={photo.number}>
              <div className="relative aspect-[4/3] overflow-hidden border border-[#263829]/35">
                <Image src={photo.src} alt={`The Parkways promotional photo ${photo.number}`} fill sizes="(max-width: 767px) 45vw, 24vw" className="object-cover" />
              </div>
              <a className="poster-link mt-2" href={photo.src} download>Download photo {photo.number}</a>
            </li>
          ))}
        </ul>
      </PosterSection>

      <PosterSection id="press-demos" title="Demos" action={<Link href="/music#setlist" className="poster-link">Cover setlist</Link>}>
        <TrackList tracks={pressTracks} />
      </PosterSection>
    </PosterPage>
  );
}
