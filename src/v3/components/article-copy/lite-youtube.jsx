"use client";

import { useState } from "react";
import { Play } from "@/v3/components/icons";

/** YouTube embed that loads only on click: a poster button first, then the privacy-enhanced iframe. */
export function LiteYouTube({ id, title, caption }) {
    const [on, setOn] = useState(false);
    return (<figure className="ar-video">
      <div className="ar-video-frame">
        {on ? (<iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>) : (<button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi_webp/${id}/hqdefault.webp`} alt={`Video thumbnail: ${title}`} width={480} height={360} loading="lazy" decoding="async"/>
            <span className="ar-video-play" aria-hidden>
              <Play fill="currentColor" strokeWidth={0}/>
            </span>
          </button>)}
      </div>
      <figcaption>
        <span className="ar-video-title">{title}</span>
        {caption ? <span>{caption}</span> : null}
      </figcaption>
    </figure>);
}
