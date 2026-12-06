"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { fr } from "../connectcard-content";
import { WhatsAppLink } from "./whatsapp-link";

const links = [
  { href: "/", label: fr.nav.home },
  { href: "/cartes", label: fr.nav.cards },
  { href: "/services", label: fr.nav.services },
  { href: "/faq", label: fr.nav.faq },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand-lockup" href="/" aria-label={fr.nav.brand}>
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>{fr.nav.brand}</span>
        </Link>
        <nav className="header-nav" aria-label={fr.accessibility.mainNavigation}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <WhatsAppLink className="header-cta" message={fr.whatsapp.general}>
          {fr.nav.cta}<span aria-hidden="true">↗</span>
        </WhatsAppLink>
      </div>
    </header>
  );
}
