import type { Metadata } from "next";
import { fr } from "../connectcard-content";
import { pageMetadata } from "../site-metadata";
import { ServicesPage } from "../components/services-page";

export const metadata: Metadata = pageMetadata({
  title: fr.meta.servicesTitle,
  description: fr.meta.servicesDescription,
  path: "/services",
});

export default function Page() {
  return <ServicesPage />;
}
