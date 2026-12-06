"use client";

import { useState } from "react";
import { fr } from "../connectcard-content";

export function HeroCardPreview() {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const activeVideo = fr.profile.videos[activeVideoIndex] ?? fr.profile.videos[0];

  return (
    <figure className="hero-media">
      <video
        key={activeVideo.src}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        controls
        preload="metadata"
        aria-label={activeVideo.ariaLabel}
      >
        <source src={activeVideo.src} type="video/mp4" />
      </video>
      <div className="hero-video-options" role="group" aria-label={fr.profile.videoChoicesLabel}>
        {fr.profile.videos.map((video, index) => (
          <button
            key={video.src}
            className={`hero-video-option ${activeVideoIndex === index ? "is-active" : ""}`}
            type="button"
            aria-pressed={activeVideoIndex === index}
            onClick={() => setActiveVideoIndex(index)}
          >
            {video.label}
          </button>
        ))}
      </div>
    </figure>
  );
}
