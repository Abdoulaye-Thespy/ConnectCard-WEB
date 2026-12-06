import type { Metadata } from "next";
import { fr } from "../connectcard-content";
import { pageMetadata } from "../site-metadata";
import { FaqPage } from "../components/faq-page";

export const metadata: Metadata = pageMetadata({
  title: fr.meta.faqTitle,
  description: fr.meta.faqDescription,
  path: "/faq",
});

export default function Page() {
  return <FaqPage />;
}
