"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { fr } from "../connectcard-content";

const videos = fr.profile.videos;
const count = videos.length;
const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (onChange: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

// Slider du hero : chaque vidéo passe à la suivante à la fin de sa lecture.
// L’utilisateur peut à tout moment choisir un type de carte, revenir ou avancer.
export function HeroCardPreview() {
  const [index, setIndex] = useState(0);
  // Lecture automatique sauf si l’utilisateur préfère réduire les animations.
  const reduceMotion = useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduceMotion;
  const setPlaying = (value: boolean) => setChoice(value);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const visibleRef = useRef(true);
  const active = videos[index];

  const go = (next: number) => {
    setIndex((next + count) % count);
    setPlaying(true);
  };

  // Lecture / pause selon l’état et la visibilité du hero (inutile de lire hors écran).
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing && visibleRef.current) video.play().catch((error: DOMException) => {
      // Lecture refusée par le navigateur : on affiche le bouton « Lire ». Les interruptions (changement de vidéo) sont ignorées.
      if (error.name === "NotAllowedError") setChoice(false);
    });
    else video.pause();
  }, [playing, index]);

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;
    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      const video = videoRef.current;
      if (!video) return;
      if (!entry.isIntersecting) video.pause();
      else if (!video.ended && video.dataset.playing === "true") video.play().catch(() => {});
    }, { threshold: 0.2 });
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);

  // Barre de progression synchronisée sur l’image (sans re-rendu React).
  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const video = videoRef.current;
      const bar = progressRef.current;
      if (visibleRef.current && video && bar && video.duration) bar.style.transform = `scaleX(${video.currentTime / video.duration})`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <figure className="hero-media" ref={figureRef}>
      <div className="hero-video-frame">
        <video
          key={active.src}
          ref={videoRef}
          className="hero-video"
          muted
          playsInline
          autoPlay={playing}
          preload="auto"
          poster={active.poster}
          data-playing={playing}
          aria-label={active.ariaLabel}
          onEnded={() => go(index + 1)}
          onClick={() => setPlaying(!playing)}
        >
          <source src={active.src} type="video/mp4" />
        </video>
      </div>
      <div className="hero-video-controls">
        <span className="hero-video-counter" aria-hidden="true">0{index + 1} / 0{count}<b>{active.label}</b></span>
        <button type="button" className="hero-video-control" aria-label={fr.profile.previous} onClick={() => go(index - 1)}>
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" className="hero-video-control" aria-label={playing ? fr.profile.pause : fr.profile.play} onClick={() => setPlaying(!playing)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" /> : <path d="M5 3l8 5-8 5z" fill="currentColor" />}
          </svg>
        </button>
        <button type="button" className="hero-video-control" aria-label={fr.profile.next} onClick={() => go(index + 1)}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <div className="hero-video-options" role="group" aria-label={fr.profile.videoChoicesLabel}>
        {videos.map((video, i) => (
          <button
            key={video.src}
            className={`hero-video-option ${index === i ? "is-active" : ""} ${i < index ? "is-done" : ""}`}
            type="button"
            aria-pressed={index === i}
            onClick={() => go(i)}
          >
            <span className="hero-video-option-label">{video.label}</span>
            <span className="hero-video-option-track" aria-hidden="true">
              {index === i && <span className="hero-video-option-progress" ref={progressRef} />}
            </span>
          </button>
        ))}
      </div>
    </figure>
  );
}
