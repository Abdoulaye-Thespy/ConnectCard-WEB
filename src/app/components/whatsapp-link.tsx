import type { AnchorHTMLAttributes, ReactNode } from "react";
import { fr } from "../connectcard-content";

export function getWhatsAppUrl(message: string) {
  const number = fr.whatsapp.number.replace(/\D/g, "");
  const recipient = number ? `/${number}` : "";
  return `https://wa.me${recipient}?text=${encodeURIComponent(message)}`;
}

type WhatsAppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  message: string;
  children: ReactNode;
};

export function WhatsAppLink({ message, children, ...props }: WhatsAppLinkProps) {
  return (
    <a href={getWhatsAppUrl(message)} target="_blank" rel="noreferrer noopener" {...props}>
      {children}
    </a>
  );
}
