import { fr } from "../connectcard-content";
import { CardsGrid } from "./cards-grid";

export function CardsPage() {
  return (
    <main className="site-container content-page">
      <header className="page-heading" data-reveal>
        <p className="eyebrow">{fr.nav.cards} · {fr.cards.price}</p>
        <h1 className="font-serif text-balance">{fr.cards.title}</h1>
      </header>
      <CardsGrid />
    </main>
  );
}
