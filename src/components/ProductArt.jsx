// Hand-drawn placeholder illustrations, one per product category.
// Swap these out for real product photography when available —
// each <ProductArt slug="..."/> usage can be replaced with an <img> tag.

function Frame({ children, bg = "#1B212B" }) {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full" role="img" aria-hidden="true">
      <rect width="240" height="160" fill={bg} />
      {children}
    </svg>
  );
}

function LightingSystem() {
  return (
    <Frame>
      <rect x="20" y="118" width="200" height="10" rx="3" fill="#2A323D" />
      <path d="M50 118 C50 78 85 56 120 56 C155 56 190 78 190 118 Z" fill="#FFB020" />
      <path d="M120 56 C155 56 190 78 190 118 L120 118 Z" fill="#E5383B" opacity="0.85" />
      <rect x="30" y="128" width="180" height="6" rx="2" fill="#12161C" />
    </Frame>
  );
}

function LightBar() {
  return (
    <Frame>
      <rect x="20" y="70" width="200" height="34" rx="8" fill="#12161C" stroke="#2A323D" strokeWidth="2" />
      {Array.from({ length: 8 }).map((_, i) => {
        const colors = ["#FFB020", "#E5383B", "#2D6CDF", "#F4F5F7"];
        return (
          <rect
            key={i}
            x={30 + i * 23}
            y="80"
            width="16"
            height="14"
            rx="2"
            fill={colors[i % colors.length]}
          />
        );
      })}
    </Frame>
  );
}

function Beacon() {
  return (
    <Frame>
      <rect x="100" y="120" width="40" height="10" rx="2" fill="#2A323D" />
      <rect x="112" y="100" width="16" height="22" fill="#12161C" />
      <ellipse cx="120" cy="80" rx="32" ry="26" fill="#E5383B" />
      <ellipse cx="120" cy="74" rx="20" ry="16" fill="#FFB020" opacity="0.85" />
      <g stroke="#F4F5F7" strokeWidth="2" opacity="0.6">
        <line x1="120" y1="30" x2="120" y2="44" />
        <line x1="78" y1="48" x2="88" y2="56" />
        <line x1="162" y1="48" x2="152" y2="56" />
      </g>
    </Frame>
  );
}

function Siren() {
  return (
    <Frame>
      <circle cx="90" cy="80" r="34" fill="#12161C" stroke="#2A323D" strokeWidth="3" />
      <circle cx="90" cy="80" r="22" fill="#2A323D" />
      <circle cx="90" cy="80" r="9" fill="#FFB020" />
      <g stroke="#E5383B" strokeWidth="4" strokeLinecap="round" opacity="0.85">
        <path d="M132 60 Q150 80 132 100" fill="none" />
        <path d="M146 50 Q172 80 146 110" fill="none" />
      </g>
    </Frame>
  );
}

function PublicAddress() {
  return (
    <Frame>
      <path d="M50 70 L100 70 L150 40 L150 120 L100 90 L50 90 Z" fill="#2D6CDF" />
      <rect x="40" y="68" width="12" height="24" rx="3" fill="#12161C" />
      <g stroke="#F4F5F7" strokeWidth="4" strokeLinecap="round" opacity="0.85">
        <path d="M160 55 Q182 80 160 105" fill="none" />
        <path d="M172 42 Q202 80 172 118" fill="none" />
      </g>
    </Frame>
  );
}

function ControlPanel() {
  return (
    <Frame>
      <rect x="30" y="34" width="180" height="92" rx="10" fill="#12161C" stroke="#2A323D" strokeWidth="2" />
      {Array.from({ length: 3 }).map((_, row) =>
        Array.from({ length: 4 }).map((__, col) => {
          const colors = ["#FFB020", "#E5383B", "#2D6CDF", "#FFB020"];
          return (
            <g key={`${row}-${col}`}>
              <rect
                x={50 + col * 38}
                y={50 + row * 24}
                width="24"
                height="14"
                rx="3"
                fill="#2A323D"
              />
              <circle
                cx={50 + col * 38 + 20}
                cy={50 + row * 24 + 7}
                r="3"
                fill={colors[(row + col) % colors.length]}
              />
            </g>
          );
        })
      )}
    </Frame>
  );
}

const MAP = {
  "emergency-vehicle-lighting-systems": LightingSystem,
  "led-light-bars": LightBar,
  "warning-beacons-strobe-lights": Beacon,
  "siren-systems": Siren,
  "public-address-systems": PublicAddress,
  "control-panels-switch-systems": ControlPanel,
};

export default function ProductArt({ slug, className = "" }) {
  const Art = MAP[slug] || LightingSystem;
  return (
    <div className={className}>
      <Art />
    </div>
  );
}
