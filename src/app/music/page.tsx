import type { Metadata } from "next";
import { PosterPage, PosterSection } from "@/common/components/layout/poster";
import { coverSongCategories } from "@/common/data/coverSongs";

export const metadata: Metadata = { title: "Music", description: "Songs you know, played live by The Parkways. Explore the cover setlist." };

export default function Music() {
  return (
    <PosterPage title="The setlist" intro="South Jersey rock and roll, playing songs that we know you know.">
      <PosterSection id="setlist" title="Songs you know">
        <p className="poster-copy">From Jersey rock and pop-punk to indie favorites and dance hits. Here’s what we play live.</p>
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

    </PosterPage>
  );
}
