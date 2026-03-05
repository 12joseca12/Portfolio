import Link from "next/link";

export default function PlansPage() {
  return (
    <section className="page-section page-root" aria-label="Plans">
      <h1 className="page-section__title">Plans</h1>
      <p className="page-section__subtitle">Download CV</p>
      <Link href="/" className="page-section__back">
        ← Volver al inicio
      </Link>
    </section>
  );
}
