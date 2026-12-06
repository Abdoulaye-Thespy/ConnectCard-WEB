import { fr } from "../connectcard-content";

export function HeroCardPreview() {
  return (
    <figure className="hero-media" aria-label={fr.profile.heroVideoLabel}>
      <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-label={fr.profile.heroVideoLabel}>
        <source src={fr.profile.video} type="video/mp4" />
      </video>
    </figure>
  );
}
