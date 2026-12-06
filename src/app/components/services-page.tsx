import { fr } from "../connectcard-content";
import { WhatsAppLink } from "./whatsapp-link";

const services = [fr.services.site, fr.services.email, fr.services.maintenance];

export function ServicesPage() {
  return (
    <main className="site-container content-page">
      <header className="page-heading">
        <p className="eyebrow">{fr.nav.services}</p>
        <h1 className="font-serif text-balance">{fr.services.title}</h1>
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
      <section className="contact-band" aria-labelledby="services-contact-title">
        <div><h2 id="services-contact-title">{fr.contact.title}</h2><p>{fr.contact.text}</p></div>
        <WhatsAppLink className="button button-light" message={fr.whatsapp.general}>
          {fr.contact.cta}<span aria-hidden="true">↗</span>
        </WhatsAppLink>
      </section>
    </main>
  );
}
