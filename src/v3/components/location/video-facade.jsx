"use client";

import { useState } from "react";

/**
 * A video hosted on the site (an MP4 in public/videos) as a poster with a play button, the same look as YouTubeFacade.
 * Nothing of the video downloads until the visitor presses play: the <video> element is only created then, and it
 * plays with sound, controls and English captions (a .vtt file next to the MP4, when given). First used for the FDE
 * capstone teasers (client, 18 Dec 2026: "on click it runs").
 */
export function VideoFacade({ src, captions, title, duration, poster }) {
    const [play, setPlay] = useState(false);
    return (<div className="relative aspect-video w-full overflow-hidden rounded-[1.25rem] bg-char ring-1 ring-hair">
      {play ? (<video src={src} poster={poster.src} title={title} controls autoPlay playsInline preload="auto" className="absolute inset-0 size-full bg-black object-contain">
          {captions ? <track kind="captions" src={captions} srcLang="en" label="English"/> : null}
        </video>) : (<button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 size-full cursor-pointer" aria-label={`Play video: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster.src} srcSet={poster.srcSet} sizes={poster.sizes} alt="" width={1920} height={1080} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"/>
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent"/>
          <span aria-hidden className="absolute top-1/2 left-1/2 inline-flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#1f4fe0] text-white shadow-[0_0.75rem_2rem_rgb(31_79_224/0.45)] transition-transform group-hover:scale-105 sm:size-[4.5rem]">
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
