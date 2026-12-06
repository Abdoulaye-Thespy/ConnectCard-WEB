import type { Metadata } from "next";
import { fr } from "../connectcard-content";
import { ServicesPage } from "../components/services-page";

export const metadata: Metadata = {
  title: fr.meta.servicesTitle,
  description: fr.meta.description,
};

export default function Page() {
  return <ServicesPage />;
}
