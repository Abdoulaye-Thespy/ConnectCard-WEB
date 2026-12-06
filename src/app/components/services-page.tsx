import { fr } from "../connectcard-content";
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

export function ServicesPage() {
  return (
    <main className="site-container content-page">
      <header className="page-heading">
        <p className="eyebrow">{fr.nav.services}</p>
        <h1 className="font-serif text-balance">{fr.services.title}</h1>
        <p className="services-intro">{fr.services.intro}</p>
      </header>
      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.name}>
            <span className="service-card-mark" aria-hidden="true">↗</span>
            <h2>{service.name}</h2>
            <p>{service.text}</p>
            <WhatsAppLink className="text-link" message={fr.whatsapp.service.replace("{service}", service.name)}>
              {fr.services.cta}<span aria-hidden="true">↗</span>
            </WhatsAppLink>
          </article>
        ))}
      </div>
      <p className="services-note">{fr.services.more}</p>
      <section className="delivery-options" aria-label={fr.services.delivery.title}>
        <p className="eyebrow">{fr.services.delivery.title}</p>
        <div className="delivery-options-grid">
          <article>
            <h2>{fr.services.delivery.individualTitle}</h2>
            <p>{fr.services.delivery.individualText}</p>
          </article>
          <article>
            <h2>{fr.services.delivery.platformTitle}</h2>
            <p>{fr.services.delivery.platformText}</p>
          </article>
        </div>
      </section>
      <p className="services-access-note">{fr.services.accessNote}</p>
      <section className="contact-band" aria-labelledby="services-contact-title">
        <div><h2 id="services-contact-title">{fr.contact.title}</h2><p>{fr.contact.text}</p></div>
        <WhatsAppLink className="button button-light" message={fr.whatsapp.general}>
          {fr.contact.cta}<span aria-hidden="true">↗</span>
        </WhatsAppLink>
      </section>
    </main>
  );
}
