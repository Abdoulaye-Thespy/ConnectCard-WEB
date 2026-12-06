import type { Metadata } from "next";
import { fr } from "../connectcard-content";
import { FaqPage } from "../components/faq-page";

export const metadata: Metadata = {
  title: fr.meta.faqTitle,
  description: fr.meta.description,
};

export default function Page() {
  return <FaqPage />;
}
