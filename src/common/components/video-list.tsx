"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type Video = { title: string; href: string; embed: string };

function Video({ video }: { video: Video }) {
  const [showPlayer, setShowPlayer] = useState(false);

  return (
    <li className="border border-[#263829]/35">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#e3edce] px-3 py-2">
        <h3 className="text-xl">{video.title}</h3>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="poster-button"
            aria-label={`${showPlayer ? "Hide player for" : "Play"} ${video.title}`}
            aria-expanded={showPlayer}
            onClick={() => setShowPlayer(open => !open)}
          >
            {!showPlayer && <Play size={14} aria-hidden="true" />}
            {showPlayer ? "Hide video" : "Play video"}
          </button>
          <a href={video.href} target="_blank" rel="noreferrer" className="poster-link" aria-label={`Open ${video.title} in a new tab`}>Open video</a>
        </div>
      </div>
      {showPlayer && <iframe className="block aspect-video w-full border-t border-[#263829]/35 bg-[#e3edce]" src={video.embed} title={`${video.title} live`} allowFullScreen />}
    </li>
  );
}

export default function VideoList({ videos }: { videos: Video[] }) {
  return <ul className="space-y-3">{videos.map(video => <Video key={video.title} video={video} />)}</ul>;
}
