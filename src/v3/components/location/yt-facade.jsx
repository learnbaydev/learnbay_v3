"use client";

import { useState } from "react";

/**
 * A YouTube video as a poster with a play button. The YouTube player (about 1 MB of scripts) loads
 * only when the visitor presses play, so the page stays fast. Uses youtube-nocookie.com.
 */
/** `poster`: the page's own thumbnail in place of YouTube's frame (FDE V4 capstone videos, client 8 Dec 2026); unset, as before */
export function YouTubeFacade({ id, title, duration, poster }) {
    const [play, setPlay] = useState(false);
    return (<div className="relative aspect-video w-full overflow-hidden rounded-[1.25rem] bg-char ring-1 ring-hair">
      {play ? (<iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="absolute inset-0 size-full border-0"/>) : (<button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 size-full cursor-pointer" aria-label={`Play video: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster?.src ?? `https://i.ytimg.com/vi_webp/${id}/hqdefault.webp`} srcSet={poster?.srcSet} sizes={poster?.sizes} alt={`Video thumbnail: ${title}`} width={poster ? 1920 : 480} height={poster ? 1080 : 360} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"/>
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent"/>
          <span aria-hidden className="absolute top-1/2 left-1/2 inline-flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-char shadow-[0_10px_30px_rgb(0_0_0/0.35)] transition-transform group-hover:scale-105 sm:size-[4.5rem]">
            <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z"/>
            </svg>
          </span>
          {duration ? (<span aria-hidden className="absolute right-3 bottom-3 rounded-md bg-black/75 px-2 py-0.5 text-[0.8125rem] font-semibold text-white tabular-nums">
              {duration}
            </span>) : null}
        </button>)}
    </div>);
}
