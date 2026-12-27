import type { Metadata } from "next";
import "./admin.css";

/* Espace privé : jamais indexé, jamais lié depuis le site public. L'en-tête et le pied du site
   sont masqués ici par admin.css, sans toucher aux composants publics. */
export const metadata: Metadata = {
  title: "Prospection",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="adm">{children}</div>;
}
