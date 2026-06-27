const COLOR_MAP = {
  amber: "#FFB020",
  alert: "#E5383B",
  signal: "#2D6CDF",
};

/**
 * A small pulsing warning-light dot. This is the site's signature motif —
 * used in the nav, hero, product cards, and footer to echo the actual
 * product (beacons / strobes) the brand sells.
 */
export default function Beacon({ color = "amber", size = 10, ring = true, className = "" }) {
  const hex = COLOR_MAP[color] || COLOR_MAP.amber;
  return (
    <span
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {ring && (
        <span
          className="absolute inline-flex h-full w-full rounded-full animate-beacon-ring"
          style={{ backgroundColor: hex }}
        />
      )}
      <span
        className="relative inline-flex rounded-full animate-beacon"
        style={{ width: size, height: size, backgroundColor: hex }}
      />
    </span>
  );
}
