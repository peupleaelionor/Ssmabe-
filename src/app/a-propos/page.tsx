import type { Metadata } from "next";
import { PageShell, PageHero } from "@/components/mvp/PageShell";
import { Logo } from "@/components/brand/Logo";

export const metadata: Metadata = {
  title: "À propos — Songi Songi Mabé",
  description: "Né à Kinshasa. Un seul point d’entrée pour connecter tous les pays d’Afrique, leur diaspora et le monde. Voix d’abord. Numéro protégé.",
};

export default function AProposPage() {
  return (
    <PageShell>
      <PageHero title="Né à Kinshasa. Conçu pour connecter toute l’Afrique et le monde." />
      <div className="mx-auto max-w-2xl space-y-6 px-5 pb-16 text-sm leading-relaxed text-gris-doux sm:text-base">
        <div className="flex justify-center"><Logo variant="stacked" withSlogan /></div>
        <p>
          Songi Songi Mabé est un téléchat vocal moderne. Il est né d’un constat simple : les voix africaines et de la diaspora sont dispersées. Pour se parler, on donne trop souvent son numéro à des inconnus ou on se perd dans des plateformes qui ne nous appartiennent pas.
        </p>
        <p>
          On a choisi de construire autrement. <strong className="text-ivoire">Un seul point d’entrée</strong> — un numéro, un WhatsApp ou le web — qui te connecte à ta ville, à ton pays, à toute l’Afrique et à la diaspora. Tu choisis ton pays, ta langue et ton ambiance. Le système route vers la bonne voix. La voix passe toujours avant le contact.
        </p>
        <p>
          Le cœur bat à Kinshasa. L’ambition est de relier chaque pays africain à ses habitants, toutes régions confondues, puis à sa diaspora en Europe, au Canada et ailleurs, et enfin au reste du monde. Des rencontres, des débats, des événements, du business et des communautés — le tout avec le numéro toujours protégé et le double consentement obligatoire.
        </p>
        <p>
          Pas de paywall qui bloque l’entrée. Tu parles gratuitement. Tu paies seulement si tu veux plus (lignes premium, priorité, événements). Pensé pour la faible connexion, les langues locales et la souveraineté des données.
        </p>
        <p className="text-terra font-medium">Un point d’entrée. Toutes les voix. Du Congo à l’Afrique, puis au monde.</p>
      </div>
    </PageShell>
  );
}
