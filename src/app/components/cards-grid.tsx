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
    <div className={`cards-grid ${compact ? "cards-grid-compact" : ""}`} data-reveal-stagger>
      {cards.map(({ key, content }) => (
        <article className={`product-card product-card-${key}`} key={key} data-reveal>
          <div className="product-card-heading">
            <h3>{content.name}</h3>
            <span className="price-label">{fr.cards.price}</span>
          </div>
          <p className="product-card-for">{content.for}</p>
          {!compact && (
            <ul className="feature-list">
              {content.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          <div className="card-addons">
            <p>{fr.services.addonLabel}</p>
            <ul aria-label={`${fr.services.addonLabel} — ${content.name}`}>
              {fr.services.addons.map((addon) => <li key={addon}>{addon}</li>)}
            </ul>
          </div>
          <WhatsAppLink className="text-link" message={fr.whatsapp.card.replace("{card}", content.name.toLowerCase())}>
            {content.cta}<span aria-hidden="true">→</span>
          </WhatsAppLink>
        </article>
      ))}
    </div>
  );
}
