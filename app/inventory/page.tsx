import Link from "next/link";

export default function InventoryPage() {
  return (
    <section className="page-section page-root" aria-label="Inventory">
      <h1 className="page-section__title">Inventory</h1>
      <p className="page-section__subtitle">Projects &amp; assets</p>
      <Link href="/" className="page-section__back">
        ← Volver al inicio
      </Link>
    </section>
  );
}
