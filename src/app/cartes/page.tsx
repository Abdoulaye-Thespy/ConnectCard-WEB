import type { Metadata } from "next";
import { fr } from "../connectcard-content";
import { pageMetadata } from "../site-metadata";
import { CardsPage } from "../components/cards-page";

export const metadata: Metadata = pageMetadata({
  title: fr.meta.cardsTitle,
  description: fr.meta.cardsDescription,
  path: "/cartes",
});

export default function Page() {
  return <CardsPage />;
}
