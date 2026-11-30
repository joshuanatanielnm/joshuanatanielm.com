"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Track = {
  title: string;
  artist: string;
  albumImageUrl: string | null;
  songUrl: string;
};

type NowPlayingResponse = {
  configured: boolean;
  isPlaying: boolean;
  track: Track | null;
};

function Equalizer() {
  return (
    <span className="ml-2 inline-flex h-3 items-end gap-0.5" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="eq-bar h-full w-0.5 rounded-full bg-brand" />
      ))}
    </span>
  );
}

/**
 * The "Listening" line of the home page's Now list. Shows the live or last
 * played Spotify track, and falls back to the written note when Spotify has
 * nothing to say.
 */
export function SpotifyNowPlaying({ fallbackText }: { fallbackText?: string }) {
  const [data, setData] = useState<NowPlayingResponse | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch("/api/spotify/now-playing", {
          cache: "no-store",
        });
        const json = (await res.json()) as NowPlayingResponse;
        if (active) setData(json);
      } catch {
        /* keep last known state */
      }
    };
    load();
    const id = setInterval(load, 30_000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  const track = data?.track;

  if (!track) {
    return <>{fallbackText ?? "Nothing right now"}</>;
  }

  return (
    <>
      <Link
        href={track.songUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-foreground/25 underline-offset-4 transition-colors duration-150 hover:decoration-brand"
      >
        {track.title}
      </Link>
      <span className="text-muted-foreground"> by {track.artist}</span>
      {data?.isPlaying ? (
        <>
          <Equalizer />
          <span className="sr-only"> (playing now)</span>
        </>
      ) : null}
    </>
  );
}
