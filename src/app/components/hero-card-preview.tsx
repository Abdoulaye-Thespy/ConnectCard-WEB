import Image from "next/image";
import { fr } from "../connectcard-content";

export function HeroCardPreview() {
  return (
    <figure className="hero-media" aria-label={fr.profile.heroVideoLabel}>
      <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster={fr.profile.photo} aria-hidden="true">
        <source src={fr.profile.video} type="video/mp4" />
      </video>
      <div className="hero-video-shade" aria-hidden="true" />
      <div className="hero-identity-card">
        <div className="hero-card-heading">
          <span className="hero-card-brand">{fr.nav.brand}</span>
          <span className="demo-badge">{fr.profile.demoStatus}</span>
        </div>
        <div className="hero-profile-row">
          <Image className="hero-profile-photo" src={fr.profile.photo} alt={fr.profile.photoAlt} width={88} height={88} unoptimized />
          <div className="hero-profile-details">
            <strong>{fr.profile.role}</strong>
            <span>{fr.profile.aiRole}</span>
          </div>
        </div>
        <div className="hero-card-bottom">
          <span>{fr.profile.educator}</span>
          <p>{fr.profile.promise}</p>
        </div>
      </div>
      <figcaption className="hero-video-caption">{fr.profile.heroVideoLabel}</figcaption>
    </figure>
  );
}
