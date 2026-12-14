import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";
import TrackList from "@/common/components/track-list";
import VideoList from "@/common/components/video-list";
import { listenLinks } from "@/common/data/band";
import { coverSongCategories } from "@/common/data/coverSongs";
import { release } from "@/common/data/epTracks";

export const metadata: Metadata = { title: "Music", description: "The Parkways’ cover setlist, Quick Hitters EP and videos from live shows." };

const liveVideos = [
  { id: "TN1OLbCLbrI", title: "Avaline" },
  { id: "Cwyavufm07Y", title: "Beach Boy" },
].map(video => ({
  title: video.title,
  href: `https://www.youtube.com/watch?v=${video.id}`,
  embed: `https://www.youtube-nocookie.com/embed/${video.id}`,
}));

export default function Music() {
  return (
    <PosterPage title="Music">
      <PosterSection id="setlist" title="Other people’s songs">
        <p className="poster-copy">Here’s some of what we play live.</p>
        <div className="grid gap-x-9 gap-y-6 md:grid-cols-2">
          {coverSongCategories.map(category => (
            <div key={category.name}>
              <h3 className="border-b border-[#263829]/40 pb-2 text-2xl">{category.name}</h3>
              <ul className="divide-y divide-[#263829]/20">
                {category.songs.map(song => {
                  const [title, artist] = song.split(" - ");
                  return (
                    <li key={song} className="poster-copy flex flex-wrap justify-between gap-x-3 py-2">
                      <span>{title}</span>
                      {artist && <span className="text-[#445844]">{artist}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </PosterSection>

      <PosterSection id="quick-hitters" title={release.title}>
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] md:gap-9">
          <Image src={release.artwork} alt={`${release.title} cover`} width={400} height={400} className="h-auto w-full max-w-96 border border-[#263829]/40" />
          <div>
            <p className="poster-copy">Our first EP came out in {release.published}.</p>
            <TrackList tracks={release.tracks} />
            <div className="mt-4 flex flex-wrap gap-4">
              {listenLinks.map(link => <a key={link.name} href={link.href} target="_blank" rel="noreferrer" className="poster-link">{link.name} <ArrowUpRight aria-hidden="true" /></a>)}
            </div>
          </div>
        </div>
      </PosterSection>

      <PosterSection id="live-videos" title="Live videos">
        <VideoList videos={liveVideos} />
      </PosterSection>
    </PosterPage>
  );
}
