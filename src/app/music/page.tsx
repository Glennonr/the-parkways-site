import type { Metadata } from "next";
import { PosterPage } from "@/common/components/layout/poster";
import { coverSongCategories } from "@/common/data/coverSongs";

export const metadata: Metadata = { title: "Music", description: "Songs you know, played live by The Parkways. Explore the cover setlist." };

export default function Music() {
  return (
    <PosterPage title="The setlist" construction="barricade">
      <section id="setlist" aria-label="Cover songs" className="poster-section scroll-mt-24">
        <div className="grid gap-x-9 gap-y-6 md:grid-cols-2">
          {coverSongCategories.map(category => (
            <div key={category.name}>
              <h2 className="setlist-category">{category.name}</h2>
              <ul className="divide-y divide-[#263829]/20">
                {category.songs.map(song => {
                  const [title, artist] = song.split(" - ");
                  return (
                    <li key={song} className="poster-copy flex flex-wrap justify-between gap-x-3 py-2">
                      <span>{title}</span>
                      {artist && <span className="ml-auto text-right text-[#445844]">{artist}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </PosterPage>
  );
}
