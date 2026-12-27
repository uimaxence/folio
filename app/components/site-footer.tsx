import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="pied">
      <div className="conteneur flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <p>
          {site.name}
          {site.siren && <> · SIREN {site.siren}</>}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {site.linkedin && (
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer noopener">
                LinkedIn
              </a>
            </li>
          )}
          {site.instagram && (
            <li>
              <a href={site.instagram} target="_blank" rel="noreferrer noopener">
                Instagram
              </a>
            </li>
          )}
          <li>
            <Link href="/mentions-legales">Mentions légales</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
