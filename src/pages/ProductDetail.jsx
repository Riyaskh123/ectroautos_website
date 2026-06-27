import { useParams, Link, Navigate } from "react-router-dom";
import { Check, MessageCircle, ArrowLeft } from "lucide-react";
import Seo, { SITE_URL } from "../lib/seo";
import ProductArt from "../components/ProductArt";
import ProductCard from "../components/ProductCard";
import { getProductBySlug, PRODUCTS } from "../data/products";
import { getWhatsAppLink } from "../lib/whatsapp";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  if (!product) return <Navigate to="/products" replace />;

  const related = PRODUCTS.filter((p) => p.group === product.group && p.slug !== product.slug).slice(0, 3);

  const enquiryMessage = `Hi ECTROAUTOS, I'd like a quote for ${product.name} (${product.code}). Please share pricing and availability.`;

  return (
    <>
      <Seo
        title={product.name}
        description={`${product.shortDescription} Manufactured by ECTROAUTOS, India. Request a quote or enquire on WhatsApp.`}
        path={`/products/${product.slug}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description,
          brand: { "@type": "Brand", name: "ECTROAUTOS" },
          url: `${SITE_URL}/products/${product.slug}`,
        }}
      />

      <section className="bg-charcoal text-paper py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Link to="/products" className="inline-flex items-center gap-1 text-sm text-paper/60 hover:text-paper mb-6">
            <ArrowLeft size={16} /> Back to products
          </Link>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="eyebrow text-amber">{product.code}</span>
              <h1 className="font-display uppercase text-3xl sm:text-4xl mt-2 tracking-wide">
                {product.name}
              </h1>
              <p className="text-paper/70 mt-4 text-lg max-w-md">{product.shortDescription}</p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  to={`/order?product=${product.slug}`}
                  className="px-6 py-3 rounded bg-amber text-charcoal font-semibold hover:bg-amber-dim transition"
                >
                  Request a Quote
                </Link>
                <a
                  href={getWhatsAppLink(enquiryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded border border-paper/30 hover:border-paper transition"
                >
                  <MessageCircle size={18} /> Enquire on WhatsApp
                </a>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border border-charcoal-line aspect-[3/2]">
              <ProductArt slug={product.slug} className="h-full w-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display uppercase text-xl tracking-wide mb-4">Overview</h2>
          <p className="text-charcoal/70 leading-relaxed mb-8">{product.description}</p>

          <h3 className="font-display uppercase text-base tracking-wide mb-3">Features</h3>
          <ul className="space-y-2">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-charcoal/75">
                <Check size={16} className="text-amber-dim mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display uppercase text-base tracking-wide mb-3">Applications</h3>
          <div className="flex flex-wrap gap-2 mb-8">
            {product.applications.map((a) => (
              <span
                key={a}
                className="px-3 py-1.5 rounded-full bg-charcoal text-paper text-xs font-mono tracking-wide"
              >
                {a}
              </span>
            ))}
          </div>

          <div className="p-6 rounded-lg border border-charcoal-line/20 bg-white">
            <p className="text-sm text-charcoal/70 mb-4">
              Need this for your fleet? Get a custom quote based on your vehicle type and
              quantity.
            </p>
            <Link
              to={`/order?product=${product.slug}`}
              className="inline-block px-5 py-2.5 rounded bg-charcoal text-paper text-sm font-semibold hover:bg-charcoal-soft transition"
            >
              Get a Custom Quote
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display uppercase text-xl tracking-wide mb-6 pb-3 border-b border-charcoal-line/20">
              Related Products
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
