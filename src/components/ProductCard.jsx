import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import ProductArt from "./ProductArt";
import Beacon from "./Beacon";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex flex-col rounded-lg border border-charcoal-line/40 bg-white overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition"
    >
      <div className="h-36">
        <ProductArt slug={product.slug} className="h-full w-full" />
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between">
          <span className="eyebrow text-charcoal/50">{product.code}</span>
          <Beacon color="amber" size={8} />
        </div>

        <h3 className="font-display text-lg uppercase tracking-wide leading-snug">
          {product.name}
        </h3>

        <p className="text-sm text-charcoal/70 flex-1">{product.shortDescription}</p>

        <span className="inline-flex items-center gap-1 text-sm font-semibold text-charcoal group-hover:text-amber-dim transition">
          View details
          <ArrowUpRight size={16} />
        </span>
      </div>
    </Link>
  );
}
