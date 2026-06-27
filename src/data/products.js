// Central product catalog. Edit this file to add, remove, or update products —
// the Products list page and individual product pages are generated from it.

export const PRODUCT_GROUPS = [
  { id: "visual", name: "Visual Warning Systems" },
  { id: "audio", name: "Audio & Communication Systems" },
  { id: "control", name: "Control Systems" },
];

export const PRODUCTS = [
  {
    slug: "emergency-vehicle-lighting-systems",
    code: "EVL-100",
    group: "visual",
    name: "Emergency Vehicle Lighting Systems",
    shortDescription:
      "High-intensity LED warning lights engineered for maximum visibility during emergency operations.",
    description:
      "Our emergency vehicle lighting systems use high-brightness LEDs in a weather-resistant housing, built to stay reliable through long shifts, harsh weather, and constant vibration. Each unit is tested for consistent output and a long operational lifespan, so visibility never depends on guesswork.",
    features: [
      "High-brightness LEDs",
      "Energy-efficient design",
      "Waterproof construction",
      "Long operational lifespan",
      "Multiple flash patterns",
      "Easy installation",
      "Weather-resistant housing",
    ],
    applications: ["Ambulances", "Police Vehicles", "Fire Rescue Vehicles", "Highway Patrol Vehicles", "Emergency Response Units"],
    keywords: "ambulance warning lights, emergency vehicle lighting systems India",
  },
  {
    slug: "led-light-bars",
    code: "LB-360",
    group: "visual",
    name: "LED Light Bars",
    shortDescription:
      "Professional-grade LED light bars delivering 360-degree visibility for emergency and service vehicles.",
    description:
      "Built from durable aluminum and fitted with ultra-bright LED modules, our light bars are designed to be seen from every angle, day or night, without drawing excessive power from the vehicle's electrical system.",
    features: [
      "Ultra-bright LED modules",
      "Multiple warning patterns",
      "Low power consumption",
      "Durable aluminum construction",
      "High visibility during day and night",
    ],
    applications: ["Ambulances", "Police Vehicles", "Fire & Rescue Vehicles", "Highway Patrol", "Fleet & Utility Vehicles"],
    keywords: "LED light bars India, vehicle safety lighting solutions",
  },
  {
    slug: "warning-beacons-strobe-lights",
    code: "WB-220",
    group: "visual",
    name: "Warning Beacons & Strobe Lights",
    shortDescription:
      "Dependable beacon and strobe warning systems for emergency and special-purpose vehicles.",
    description:
      "Compact, rugged, and easy to mount, our beacon and strobe range gives recovery, municipal, and security vehicles a clear, attention-grabbing warning signal without the bulk of a full light bar.",
    features: [
      "Bright multi-angle visibility",
      "Magnetic and permanent mount options",
      "Durable, impact-resistant lens",
      "Multiple flash sequences",
      "Low-profile design",
    ],
    applications: ["Ambulances", "Recovery Vehicles", "Municipal Vehicles", "Utility Service Vehicles", "Security Vehicles"],
    keywords: "beacon lights manufacturer, strobe warning lights",
  },
  {
    slug: "siren-systems",
    code: "SR-450",
    group: "audio",
    name: "Siren Systems",
    shortDescription:
      "High-performance electronic sirens designed for effective emergency warning and traffic clearance.",
    description:
      "Our electronic siren units deliver powerful, distinct audio output across multiple tone settings, in a compact housing that integrates cleanly into any emergency vehicle's existing electrical setup.",
    features: [
      "Powerful audio output",
      "Multiple siren tones",
      "Compact design",
      "Easy vehicle integration",
      "Long-lasting performance",
    ],
    applications: ["Ambulances", "Police Vehicles", "Fire Rescue Vehicles", "Disaster Response Units"],
    keywords: "police vehicle sirens, emergency vehicle sound systems",
  },
  {
    slug: "public-address-systems",
    code: "PA-300",
    group: "audio",
    name: "Public Address Systems",
    shortDescription:
      "Vehicle-mounted PA systems enabling clear communication during emergency operations and public announcements.",
    description:
      "When a siren isn't enough, our public address systems let crews speak directly to the public — clearly and audibly — during traffic management, evacuations, or public safety operations.",
    features: [
      "Clear, high-output audio",
      "Microphone and siren control integration",
      "Weatherproof speaker housing",
      "Adjustable volume control",
    ],
    applications: ["Police Vehicles", "Disaster Response Units", "Emergency Services", "Public Safety Operations"],
    keywords: "emergency warning systems, vehicle public address system India",
  },
  {
    slug: "control-panels-switch-systems",
    code: "CP-180",
    group: "control",
    name: "Control Panels & Switch Systems",
    shortDescription:
      "Advanced control units for seamless operation of lighting, sirens, and emergency warning devices.",
    description:
      "One panel, full command. Our control and switch systems bring lighting, siren, and PA operation into a single, user-friendly interface, so crews can manage every warning device without taking their eyes off the road for long.",
    features: [
      "User-friendly controls",
      "Multiple output channels",
      "Reliable switching performance",
      "Integrated system management",
    ],
    applications: ["Ambulances", "Police Vehicles", "Fire Rescue Vehicles", "Fleet Builders & Fabricators"],
    keywords: "emergency vehicle control panel, switch box manufacturer India",
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByGroup(groupId) {
  return PRODUCTS.filter((p) => p.group === groupId);
}
