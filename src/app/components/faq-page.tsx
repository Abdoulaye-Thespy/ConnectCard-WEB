import { fr } from "../connectcard-content";
import { WhatsAppLink } from "./whatsapp-link";

export function FaqPage() {
  return (
    <main className="site-container content-page faq-page">
      <header className="page-heading" data-reveal>
        <p className="eyebrow">{fr.nav.faq}</p>
        <h1 className="font-serif text-balance">{fr.faq.title}</h1>
      </header>
      <section className="faq-list" aria-label={fr.faq.title} data-reveal-stagger>
        {fr.faq.items.map((item) => (
          <details className="faq-item" key={item.q} data-reveal>
            <summary>{item.q}<span aria-hidden="true">+</span></summary>
            <p>{item.a}</p>
          </details>
        ))}
      </section>
      <section className="contact-band" data-reveal id="contact" aria-labelledby="faq-contact-title">
        <div><h2 id="faq-contact-title">{fr.contact.title}</h2><p>{fr.contact.text}</p></div>
        <WhatsAppLink className="button button-light" message={fr.whatsapp.general}>
          {fr.contact.cta}<span aria-hidden="true">↗</span>
        </WhatsAppLink>
      </section>
    </main>
  );
}
