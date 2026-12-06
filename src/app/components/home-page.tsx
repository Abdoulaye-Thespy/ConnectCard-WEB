import Link from "next/link";
import { fr } from "../connectcard-content";
import { HeroCardPreview } from "./hero-card-preview";
import { CardsGrid } from "./cards-grid";
import { WhatsAppLink } from "./whatsapp-link";

const services = [
  fr.services.management,
  fr.services.maintenance,
  fr.services.crm,
  fr.services.ai,
  fr.services.access,
  fr.services.customFeatures,
];

export function HomePage() {
  return (
    <main className="home-page">
      <div className="site-container">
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
          <div className="section-heading" data-reveal>
            <div><p className="eyebrow">{fr.cards.price}</p><h2 id="home-cards-title">{fr.cards.title}</h2></div>
            <Link className="text-link" href="/cartes">{fr.nav.cards}<span aria-hidden="true">↗</span></Link>
          </div>
          <CardsGrid compact />
        </section>
      </div>

      <section className="services-immersive" aria-labelledby="home-services-title">
        <div className="site-container services-immersive-inner">
          <div className="services-immersive-intro" data-reveal>
            <p className="eyebrow">{fr.nav.services}</p>
            <h2 id="home-services-title">{fr.services.title}</h2>
            <p>{fr.services.intro}</p>
            <Link className="text-link text-link-light" href="/services">{fr.nav.services}<span aria-hidden="true">↗</span></Link>
          </div>
          <div>
            <ol className="services-immersive-list" data-reveal-stagger>
              {services.map((service, index) => (
                <li className="services-immersive-item" key={service.name} data-reveal>
                  <span className="services-immersive-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{service.name}</h3><p>{service.text}</p></div>
                </li>
              ))}
            </ol>
            <p className="services-immersive-note" data-reveal>{fr.services.more}</p>
          </div>
        </div>
      </section>

      <div className="site-container">
        <section className="home-faq section-block" aria-labelledby="home-faq-title">
          <div className="section-heading section-heading-small" data-reveal>
            <h2 id="home-faq-title">{fr.faq.title}</h2>
            <Link className="text-link" href="/faq">{fr.nav.faq}<span aria-hidden="true">↗</span></Link>
          </div>
          <div className="home-faq-list" data-reveal-stagger>
            {fr.faq.items.slice(0, 2).map((item) => (
              <details className="faq-item" key={item.q} data-reveal>
                <summary>{item.q}<span aria-hidden="true">+</span></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <div className="contact-band" data-reveal>
            <div><h2>{fr.contact.title}</h2><p>{fr.contact.text}</p></div>
            <WhatsAppLink className="button button-light" message={fr.whatsapp.general}>
              {fr.contact.cta}<span aria-hidden="true">↗</span>
            </WhatsAppLink>
          </div>
        </section>
      </div>
    </main>
  );
}
