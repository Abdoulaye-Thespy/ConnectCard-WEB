import type { Metadata } from "next";
import { fr } from "../connectcard-content";
import { CardsPage } from "../components/cards-page";

export const metadata: Metadata = {
  title: fr.meta.cardsTitle,
  description: fr.meta.description,
};

export default function Page() {
  return <CardsPage />;
}
