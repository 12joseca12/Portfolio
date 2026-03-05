import Link from "next/link";

export default function BlogPage() {
  return (
    <section className="page-section page-root" aria-label="Blog">
      <h1 className="page-section__title">Blog</h1>
      <p className="page-section__subtitle">Articles & posts</p>
      <Link href="/" className="page-section__back">
        ← Volver al inicio
      </Link>
    </section>
  );
}
