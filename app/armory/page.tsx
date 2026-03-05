import Link from "next/link";

export default function ArmoryPage() {
  return (
    <section className="page-section page-root" aria-label="Armory">
      <h1 className="page-section__title">Armory</h1>
      <p className="page-section__subtitle">Tech stack / tools</p>
      <Link href="/" className="page-section__back">
        ← Volver al inicio
      </Link>
    </section>
  );
}
