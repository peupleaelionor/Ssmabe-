import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Tarifs — Songi Songi Mabé",
  description: "Prends une ligne. Parle. Gratuit pour Mboka et Lingala. Crédits pour les modes premium, priorité et contact après consentement. Mobile Money + Stripe.",
};

const freeModes = [
  { name: "Mboka", icon: "🏙️", text: "Amour local, même ville — gratuit" },
  { name: "Lingala", icon: "🎵", text: "Musique et culture — gratuit" },
  { name: "Cercles publics", icon: "👥", text: "Participation limitée — gratuit" },
];

const creditPacks = [
  { name: "Ligne simple", credits: "5 crédits", price: "à partir de 500 FCFA / 1 €", text: "Pour un appel ou un salon premium." },
  { name: "Ligne active", credits: "20 crédits", price: "à partir de 2 000 FCFA / 4 €", text: "Priorité de matching + modes Sérieux / Diaspora." },
  { name: "Ligne pro", credits: "50 crédits", price: "à partir de 4 500 FCFA / 9 €", text: "Nuit, Respect, Monde + contact après consentement." },
];

const organizerPacks = [
  { name: "Créateur", price: "9,99 € / mois", text: "Profil, cercle public, salon vocal." },
  { name: "Association", price: "19 € / mois", text: "Cercle vérifié, annonces, membres." },
  { name: "Business local", price: "29 € / mois", text: "Page, annonces, WhatsApp, coupons." },
];

export default function TarifsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-b from-noir-abysse via-vert-nuit to-noir-abysse font-sans text-ivoire antialiased">
      <Header />

      <section className="px-5 pb-12 pt-28 sm:pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terra">Tu prends une ligne</p>
          <h1 className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.05] text-ivoire sm:text-5xl">
            Gratuit pour parler.<br />Crédits pour aller plus loin.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gris-doux">
            Le cœur reste simple : tu choisis une ambiance, tu parles, ton numéro reste caché. Les modes premium et la priorité se débloquent avec des crédits. Mobile Money en Afrique, Stripe en diaspora.
          </p>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 text-center font-display text-2xl font-semibold text-ivoire">Gratuit</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {freeModes.map((m) => (
              <article key={m.name} className="rounded-3xl border border-olive/15 bg-white/[0.035] p-5 text-center">
                <div className="text-3xl">{m.icon}</div>
                <h3 className="mt-2 font-display text-lg font-semibold">{m.name}</h3>
                <p className="mt-1 text-sm text-gris-doux">{m.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center font-display text-2xl font-semibold text-ivoire">Prends une ligne (crédits)</h2>
          <p className="mb-8 text-center text-sm text-gris-doux">Pour les modes Sérieux, Diaspora, Nuit, Respect, Monde et la priorité de matching.</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {creditPacks.map((p) => (
              <article key={p.name} className="flex flex-col rounded-3xl border border-terra/30 bg-terra/10 p-6">
                <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-terra">{p.credits}</p>
                <p className="mt-2 text-lg font-semibold text-ivoire">{p.price}</p>
                <p className="mt-3 text-sm leading-relaxed text-gris-doux">{p.text}</p>
                <Link href="/beta?source=tarifs" className="mt-6 flex min-h-11 items-center justify-center rounded-full bg-terra px-5 py-2.5 text-sm font-semibold text-noir-abysse transition hover:bg-terra-dark">
                  Rejoindre la bêta
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-olive/20 bg-white/[0.03] p-6 sm:p-8">
          <h2 className="mb-6 text-center font-display text-2xl font-semibold text-ivoire">Pour organiser (créateurs, assos, business)</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {organizerPacks.map((p) => (
              <article key={p.name} className="rounded-3xl border border-olive/15 bg-noir-abysse/40 p-5">
                <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-terra">{p.price}</p>
                <p className="mt-2 text-sm text-gris-doux">{p.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/create" className="inline-flex min-h-11 items-center justify-center rounded-full border border-olive/35 px-7 py-3 text-sm font-semibold text-ivoire transition hover:border-terra/60">
              Créer mon cercle
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 text-center">
        <p className="text-sm text-gris-doux">Paiements : Mobile Money (M-Pesa, Airtel, Orange, MTN, Wave) · Stripe / PayPal pour la diaspora.</p>
        <p className="mt-2 text-xs text-gris-doux">Numéro jamais affiché · Contact uniquement après consentement mutuel · 18+</p>
      </section>

      <Footer />
    </main>
  );
}
