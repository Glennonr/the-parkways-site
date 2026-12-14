"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { previewLengthSeconds, type Track } from "@/common/data/epTracks";

export default function TrackList({ tracks }: { tracks: Track[] }) {
  const [playing, setPlaying] = useState<number | null>(null);
  const [error, setError] = useState("");
  const audio = useRef<HTMLAudioElement>(null);
  const activeTrack = useRef<number | null>(null);

  async function toggleTrack(id: number, src: string) {
    const player = audio.current;
    if (!player) return;
    setError("");

    if (activeTrack.current !== id) {
      activeTrack.current = id;
      player.src = src;
    } else if (!player.paused) {
      player.pause();
      return;
    }

    try {
      await player.play();
    } catch (error) {
      if (activeTrack.current === id && !(error instanceof DOMException && error.name === "AbortError")) {
        setError("That preview couldn’t play.");
      }
    }
  }

  return (
    <>
      <p className="poster-copy mb-2">{previewLengthSeconds}-second previews</p>
      <ul className="divide-y divide-[#263829]/25 border-y border-[#263829]/25">
        {tracks.map(track => (
          <li key={track.id} className="flex min-h-11 items-center gap-3 py-1">
            <button
              type="button"
              onClick={() => toggleTrack(track.id, track.audioPreview)}
              aria-label={`${playing === track.id ? "Pause" : "Play"} ${track.title}`}
              className="grid size-10 shrink-0 place-items-center border border-[#263829]/45 hover:bg-primary"
            >
              {playing === track.id ? <Pause aria-hidden="true" size={16} /> : <Play aria-hidden="true" size={16} />}
            </button>
            <span>{track.title}</span>
          </li>
        ))}
      </ul>
      <audio ref={audio} preload="none" onPlay={() => setPlaying(activeTrack.current)} onPause={() => setPlaying(null)} onEnded={() => setPlaying(null)} />
      {error && <p role="status" className="poster-copy mt-3">{error}</p>}
    </>
  );
}
