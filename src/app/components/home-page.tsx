import Link from "next/link";
import { fr } from "../connectcard-content";
import { HeroCardPreview } from "./hero-card-preview";
import { CardsGrid } from "./cards-grid";
import { WhatsAppLink } from "./whatsapp-link";

const services = [
  fr.services.management,
  fr.services.email,
  fr.services.maintenance,
  fr.services.crm,
  fr.services.ai,
  fr.services.access,
  fr.services.customFeatures,
];

export function HomePage() {
  return (
    <main className="site-container home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">{fr.hero.note}</p>
          <h1 className="font-serif text-balance">{fr.hero.title}</h1>
          <p className="hero-lead">{fr.hero.lead}</p>
          <div className="hero-actions">
            <WhatsAppLink className="button button-primary" message={fr.whatsapp.general}>
              {fr.hero.cta}<span aria-hidden="true">↗</span>
            </WhatsAppLink>
            <Link className="button button-secondary" href="/cartes">{fr.hero.secondaryCta}</Link>
          </div>
        </div>
        <HeroCardPreview />
      </section>

      <section className="home-cards section-block" aria-labelledby="home-cards-title">
        <div className="section-heading">
          <div><p className="eyebrow">{fr.cards.price}</p><h2 id="home-cards-title">{fr.cards.title}</h2></div>
          <Link className="text-link" href="/cartes">{fr.nav.cards}<span aria-hidden="true">↗</span></Link>
        </div>
        <CardsGrid compact />
      </section>

      <section className="home-bottom-grid section-block">
        <div className="home-services">
          <div className="section-heading section-heading-small">
            <h2>{fr.services.title}</h2>
            <Link className="text-link" href="/services">{fr.nav.services}<span aria-hidden="true">↗</span></Link>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <div className="service-row" key={service.name}>
                <div><h3>{service.name}</h3><p>{service.text}</p></div>
                <span aria-hidden="true">↗</span>
              </div>
            ))}
          </div>
          <p className="muted-copy">{fr.services.more}</p>
        </div>
        <div className="home-faq">
          <div className="section-heading section-heading-small">
            <h2>{fr.faq.title}</h2>
            <Link className="text-link" href="/faq">{fr.nav.faq}<span aria-hidden="true">↗</span></Link>
          </div>
          {fr.faq.items.slice(0, 2).map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}<span aria-hidden="true">+</span></summary>
              <p>{item.a}</p>
            </details>
          ))}
          <WhatsAppLink className="text-link home-contact-link" message={fr.whatsapp.general}>
            {fr.contact.cta}<span aria-hidden="true">↗</span>
          </WhatsAppLink>
        </div>
      </section>
    </main>
  );
}
