import Link from "next/link";
import { fr } from "../connectcard-content";
import { WhatsAppLink } from "./whatsapp-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-brand">
          <Link className="brand-lockup" href="/">
            <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
            <span>{fr.nav.brand}</span>
          </Link>
          <p>{fr.footer.copyright}</p>
        </div>
        <nav className="footer-nav" aria-label={fr.accessibility.footerNavigation}>
          <Link href="/cartes">{fr.nav.cards}</Link>
          <Link href="/services">{fr.nav.services}</Link>
          <Link href="/faq">{fr.nav.faq}</Link>
        </nav>
        <WhatsAppLink className="footer-contact" message={fr.whatsapp.general}>
          {fr.nav.cta}<span aria-hidden="true">↗</span>
        </WhatsAppLink>
      </div>
    </footer>
  );
}
