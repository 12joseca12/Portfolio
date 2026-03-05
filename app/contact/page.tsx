import Link from "next/link";

export default function ContactPage() {
  return (
    <section className="page-section page-root" aria-label="Contact">
      <h1 className="page-section__title">Contact</h1>
      <p className="page-section__subtitle">Social channels</p>
      <Link href="/" className="page-section__back">
        ← Volver al inicio
      </Link>
    </section>
  );
}
