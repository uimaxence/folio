"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function Connexion() {
  const router = useRouter();
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    setEnvoi(true);
    setErreur(null);
    try {
      const rep = await fetch("/api/admin/connexion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ motDePasse }),
      });
      if (rep.ok) {
        router.refresh();
        return;
      }
      const corps = (await rep.json().catch(() => null)) as { erreur?: string } | null;
      setErreur(corps?.erreur ?? "Connexion impossible.");
      setMotDePasse("");
    } catch {
      setErreur("Pas de réseau. Réessayez.");
    }
    setEnvoi(false);
  }

  return (
    <form className="adm-connexion" onSubmit={envoyer}>
      <h1 className="adm-titre">Prospection</h1>
      <label className="adm-champ">
        <span>Mot de passe</span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          autoFocus
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
        />
      </label>
      {erreur && (
        <p className="adm-erreur" role="alert">
          {erreur}
        </p>
      )}
      <button type="submit" className="btn btn-principal" disabled={envoi}>
        {envoi ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}
