import Image from "next/image";
import { site } from "@/lib/site";

/** Le visage, en petit : la photo, le nom, une ligne. Jamais de portrait en grand. */
export function Signature({ texte, className = "" }: { texte: string; className?: string }) {
  return (
    <div className={`signature ${className}`}>
      <Image src="/avatar.jpg" alt={`Portrait de ${site.name}`} width={48} height={48} />
      <p>
        {site.name}
        <br />
        <span className="secondaire">{texte}</span>
      </p>
    </div>
  );
}
