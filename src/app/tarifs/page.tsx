import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Tarifs — Songi Songi Mabé",
  description: "Comme Beurtelechat, mais pour l’Afrique. Entre et parle gratuitement. Lignes premium, événements et priorité en option. Numéro protégé.",
};

export default function TarifsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-b from-noir-abysse via-vert-nuit to-noir-abysse font-sans text-ivoire antialiased">
      <Header />

      <section className="px-5 pb-12 pt-28 sm:pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terra">Téléchat vocal</p>
          <h1 className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.05] text-ivoire sm:text-5xl">
            Parle gratuitement.<br />Paie seulement si tu veux plus.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gris-doux">
            Comme les lignes téléphoniques de rencontre, mais pensé pour l’Afrique et la diaspora. Tu entres, tu choisis une ambiance ou ta ville, tu parles. Ton numéro reste caché. Les lignes premium, événements et priorités sont optionnels.
          </p>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-center font-display text-2xl font-semibold text-ivoire">Gratuit pour tout le monde</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <article className="rounded-3xl border border-olive/15 bg-white/[0.035] p-5 text-center">
              <div className="text-3xl">📞</div>
              <h3 className="mt-2 font-display text-lg font-semibold">Appels de base</h3>
              <p className="mt-1 text-sm text-gris-doux">Matching local, Mboka, Lingala, cercles publics — parle sans payer.</p>
            </article>
            <article className="rounded-3xl border border-olive/15 bg-white/[0.035] p-5 text-center">
              <div className="text-3xl">📍</div>
              <h3 className="mt-2 font-display text-lg font-semibold">Ta ville & diaspora</h3>
              <p className="mt-1 text-sm text-gris-doux">Kinshasa, Goma, Paris, Bruxelles… entre et discute.</p>
            </article>
            <article className="rounded-3xl border border-olive/15 bg-white/[0.035] p-5 text-center">
              <div className="text-3xl">🔒</div>
              <h3 className="mt-2 font-display text-lg font-semibold">Numéro protégé</h3>
              <p className="mt-1 text-sm text-gris-doux">Jamais affiché. Contact seulement après double consentement.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center font-display text-2xl font-semibold text-ivoire">Lignes premium & événements (optionnels)</h2>
          <p className="mb-8 text-center text-sm text-gris-doux">Pour ceux qui veulent plus de temps, priorité, salons spéciaux ou événements. Facturé à la minute ou par crédit / Mobile Money.</p>
          <div className="grid gap-4 sm:grid-cols-3">
            <article className="flex flex-col rounded-3xl border border-terra/30 bg-terra/10 p-6">
              <h3 className="font-display text-xl font-semibold">Ligne prioritaire</h3>
              <p className="mt-2 text-sm text-gris-doux">Matching plus rapide, modes Nuit / Sérieux / Diaspora.</p>
              <p className="mt-4 text-sm font-semibold text-terra">À la minute ou pack crédits</p>
            </article>
            <article className="flex flex-col rounded-3xl border border-terra/30 bg-terra/10 p-6">
              <h3 className="font-display text-xl font-semibold">Événements & débats</h3>
              <p className="mt-2 text-sm text-gris-doux">Salons thématiques, soirées vocales, sujets de conversation.</p>
              <p className="mt-4 text-sm font-semibold text-terra">Entrée optionnelle</p>
            </article>
            <article className="flex flex-col rounded-3xl border border-terra/30 bg-terra/10 p-6">
              <h3 className="font-display text-xl font-semibold">Contact après accord</h3>
              <p className="mt-2 text-sm text-gris-doux">Échange de contact uniquement si les deux acceptent.</p>
              <p className="mt-4 text-sm font-semibold text-terra">Inclus ou léger supplément</p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-3xl text-center rounded-[2rem] border border-olive/20 bg-white/[0.03] p-8">
          <h2 className="font-display text-2xl font-semibold text-ivoire">Pourquoi ça marche mieux</h2>
          <p className="mt-4 text-sm leading-relaxed text-gris-doux">
            Les sites de rencontre classiques demandent trop de photos, de swipe et de temps. Ici c’est la voix, le téléphone, ta ville. Tu entres comme sur une ligne classique, tu parles, tu rencontres. On peut y ajouter des événements, des débats et des cercles sans jamais bloquer l’accès de base.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/beta" className="flex min-h-11 items-center justify-center rounded-full bg-terra px-8 py-3 text-sm font-semibold text-noir-abysse transition hover:bg-terra-dark">
              Entrer gratuitement
            </Link>
            <Link href="/communautes" className="flex min-h-11 items-center justify-center rounded-full border border-olive/35 px-8 py-3 text-sm font-semibold text-ivoire transition hover:border-terra/60">
              Voir les cercles
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-8 text-center">
        <p className="text-sm text-gris-doux">Paiements optionnels : Mobile Money (M-Pesa, Airtel, Orange, MTN, Wave) · numéros premium · Stripe diaspora.</p>
        <p className="mt-2 text-xs text-gris-doux">Numéro jamais affiché · Double consentement · 18+ · Mode léger disponible</p>
      </section>

      <Footer />
    </main>
  );
}
