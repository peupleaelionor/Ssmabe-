import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Tarifs — Songi Songi Mabé",
  description: "Un seul point d’entrée pour l’Afrique et le monde. Parle gratuitement. Lignes premium et événements optionnels. Numéro protégé.",
};

export default function TarifsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-b from-noir-abysse via-vert-nuit to-noir-abysse font-sans text-ivoire antialiased">
      <Header />

      <section className="px-5 pb-12 pt-28 sm:pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terra">Un point d’entrée mondial</p>
          <h1 className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.05] text-ivoire sm:text-5xl">
            Parle gratuitement.<br />Paie seulement si tu veux plus.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gris-doux">
            Un seul numéro, WhatsApp ou web pour te connecter à ta ville, à toute l’Afrique et à la diaspora. Comme les lignes de rencontre classiques, mais pensé pour l’Afrique et le monde. Ton numéro reste caché.
          </p>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-center font-display text-2xl font-semibold text-ivoire">Gratuit pour tout le monde</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <article className="rounded-3xl border border-olive/15 bg-white/[0.035] p-5 text-center">
              <div className="text-3xl">📞</div>
              <h3 className="mt-2 font-display text-lg font-semibold">Entrée unique</h3>
              <p className="mt-1 text-sm text-gris-doux">Un numéro / WhatsApp / web. On route vers ton pays et ta ville.</p>
            </article>
            <article className="rounded-3xl border border-olive/15 bg-white/[0.035] p-5 text-center">
              <div className="text-3xl">📍</div>
              <h3 className="mt-2 font-display text-lg font-semibold">Afrique + diaspora</h3>
              <p className="mt-1 text-sm text-gris-doux">Du Congo à tous les pays africains, puis Europe et monde.</p>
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
          <h2 className="mb-2 text-center font-display text-2xl font-semibold text-ivoire">Premium & événements (optionnels)</h2>
          <p className="mb-8 text-center text-sm text-gris-doux">Pour ceux qui veulent plus de temps, priorité, débats ou salons spéciaux. Mobile Money, crédits ou numéro premium.</p>
          <div className="grid gap-4 sm:grid-cols-3">
            <article className="flex flex-col rounded-3xl border border-terra/30 bg-terra/10 p-6">
              <h3 className="font-display text-xl font-semibold">Ligne prioritaire</h3>
              <p className="mt-2 text-sm text-gris-doux">Matching plus rapide, modes spéciaux, plus de temps.</p>
              <p className="mt-4 text-sm font-semibold text-terra">À la minute ou pack</p>
            </article>
            <article className="flex flex-col rounded-3xl border border-terra/30 bg-terra/10 p-6">
              <h3 className="font-display text-xl font-semibold">Événements & débats</h3>
              <p className="mt-2 text-sm text-gris-doux">Salons thématiques, sujets de conversation, soirées vocales.</p>
              <p className="mt-4 text-sm font-semibold text-terra">Entrée optionnelle</p>
            </article>
            <article className="flex flex-col rounded-3xl border border-terra/30 bg-terra/10 p-6">
              <h3 className="font-display text-xl font-semibold">Contact après accord</h3>
              <p className="mt-2 text-sm text-gris-doux">Échange uniquement si les deux personnes acceptent.</p>
              <p className="mt-4 text-sm font-semibold text-terra">Inclus ou léger supplément</p>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-3xl text-center rounded-[2rem] border border-olive/20 bg-white/[0.03] p-8">
          <h2 className="font-display text-2xl font-semibold text-ivoire">La vision</h2>
          <p className="mt-4 text-sm leading-relaxed text-gris-doux">
            Un seul point d’entrée pour connecter tous les pays d’Afrique entre eux et avec leur diaspora, en commençant par le Congo. Puis l’Europe et le monde. La voix d’abord. Les événements et les débats ensuite. Sans jamais forcer le paiement pour simplement parler.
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
        <p className="text-sm text-gris-doux">Paiements optionnels : Mobile Money · numéros premium locaux quand le volume le justifie · Stripe diaspora.</p>
        <p className="mt-2 text-xs text-gris-doux">Numéro jamais affiché · Double consentement · 18+ · Mode léger</p>
      </section>

      <Footer />
    </main>
  );
}
