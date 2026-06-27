import { Link } from "react-router-dom";
import Seo from "../lib/seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you're looking for doesn't exist." path="/404" />
      <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <span className="eyebrow text-amber-dim mb-3">404</span>
        <h1 className="font-display uppercase text-3xl tracking-wide mb-4">Page Not Found</h1>
        <p className="text-charcoal/60 mb-8 max-w-sm">
          The page you're looking for has moved or doesn't exist.
        </p>
        <Link to="/" className="px-6 py-3 rounded bg-charcoal text-paper font-semibold hover:bg-charcoal-soft transition">
          Back to Home
        </Link>
      </section>
    </>
  );
}
