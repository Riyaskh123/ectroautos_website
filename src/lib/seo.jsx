import { useEffect } from "react";

// TODO: replace with your live domain once deployed
export const SITE_URL = "https://www.ectroautos.com";
export const SITE_NAME = "ECTROAUTOS";

function setMetaByAttr(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Drop this at the top of any page to set that page's title, meta description,
 * canonical URL, Open Graph / Twitter tags, and optional JSON-LD structured data.
 */
export default function Seo({ title, description, path = "/", image, jsonLd }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
    const fullUrl = `${SITE_URL}${path}`;
    const imageUrl = image || `${SITE_URL}/og-image.jpg`;

    document.title = fullTitle;

    setMetaByAttr("name", "description", description);
    setLink("canonical", fullUrl);

    setMetaByAttr("property", "og:title", fullTitle);
    setMetaByAttr("property", "og:description", description);
    setMetaByAttr("property", "og:type", "website");
    setMetaByAttr("property", "og:url", fullUrl);
    setMetaByAttr("property", "og:image", imageUrl);
    setMetaByAttr("property", "og:site_name", SITE_NAME);

    setMetaByAttr("name", "twitter:card", "summary_large_image");
    setMetaByAttr("name", "twitter:title", fullTitle);
    setMetaByAttr("name", "twitter:description", description);
    setMetaByAttr("name", "twitter:image", imageUrl);

    let script = document.getElementById("page-jsonld");
    if (jsonLd) {
      if (!script) {
        script = document.createElement("script");
        script.id = "page-jsonld";
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    } else if (script) {
      script.remove();
    }
  }, [title, description, path, image, jsonLd]);

  return null;
}
