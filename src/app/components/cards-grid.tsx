import Image from "next/image";
import { fr } from "../connectcard-content";
import { WhatsAppLink } from "./whatsapp-link";

const cards = [
  { key: "visite", content: fr.cards.visite },
  { key: "professionnelle", content: fr.cards.professionnelle },
  { key: "membre", content: fr.cards.membre },
  { key: "scolaire", content: fr.cards.scolaire },
] as const;

export function CardsGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`cards-grid ${compact ? "cards-grid-compact" : ""}`}>
      {cards.map(({ key, content }) => (
        <article className={`product-card product-card-${key}`} key={key}>
          <div className="product-card-heading">
            <h3>{content.name}</h3>
            <span className="price-label">{fr.cards.price}</span>
          </div>
          <p className="product-card-for">{content.for}</p>
          <div className="card-profile-preview">
            <Image className="card-profile-photo" src={fr.profile.photo} alt={fr.profile.photoAlt} width={72} height={72} unoptimized />
            <div className="card-profile-copy">
              <span className="card-preview-label">{content.previewLabel}</span>
              <strong>{fr.profile.role}</strong>
              <span className="card-preview-secondary">{fr.profile.aiRole}</span>
              <span className="card-preview-status">{content.previewStatus}</span>
            </div>
          </div>
          {!compact && (
            <ul className="feature-list">
              {content.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          <WhatsAppLink className="text-link" message={fr.whatsapp.card.replace("{card}", content.name.toLowerCase())}>
            {content.cta}<span aria-hidden="true">↗</span>
          </WhatsAppLink>
        </article>
      ))}
    </div>
  );
}
