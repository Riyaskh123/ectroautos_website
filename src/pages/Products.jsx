import Seo, { SITE_URL } from "../lib/seo";
import ProductCard from "../components/ProductCard";
import { PRODUCT_GROUPS, getProductsByGroup } from "../data/products";

export default function Products() {
  return (
    <>
      <Seo
        title="Emergency Vehicle Equipment Products"
        description="Browse ECTROAUTOS's full range of emergency vehicle equipment: LED lighting systems, light bars, warning beacons, siren systems, public address systems, and control panels."
        path="/products"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          url: `${SITE_URL}/products`,
          name: "ECTROAUTOS Emergency Vehicle Equipment",
        }}
      />

      <section className="bg-charcoal text-paper py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <span className="eyebrow text-amber">Catalog</span>
          <h1 className="font-display uppercase text-3xl sm:text-4xl mt-2 tracking-wide">
            Emergency Vehicle Lighting &amp; Sound Equipment
          </h1>
          <p className="text-paper/60 mt-4 max-w-xl">
            Lighting, audio warning, and control systems engineered for ambulances, police
            vehicles, fire &amp; rescue units, and government fleets.
          </p>
        </div>
      </section>

      {PRODUCT_GROUPS.map((group) => {
        const products = getProductsByGroup(group.id);
        if (!products.length) return null;
        return (
          <section key={group.id} className="py-14 max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display uppercase text-xl tracking-wide mb-6 pb-3 border-b border-charcoal-line/20">
              {group.name}
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {products.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
