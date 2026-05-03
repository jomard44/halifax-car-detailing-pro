export const services = [
  {
    id: "exterior-wash",
    name: "Exterior Wash",
    shortDesc: "Hand wash, wheel clean & shine",
    description:
      "A thorough hand wash using premium pH-balanced soap, wheel cleaning, tire shine, and streak-free window treatment. Your car's first impression matters.",
    includes: [
      "Hand wash with foam cannon",
      "Wheel & tire cleaning",
      "Tire dressing & shine",
      "Window & mirror cleaning",
      "Door jamb wipe-down",
    ],
    price: "From $50",
    priceRange: "$50 – $80",
    icon: "Droplets",
  },
  {
    id: "interior-detail",
    name: "Interior Detail",
    shortDesc: "Deep clean for your cabin",
    description:
      "Complete interior vacuum, dashboard & console wipe-down, leather/fabric treatment, glass cleaning, and odor elimination. Step into a fresh ride.",
    includes: [
      "Full vacuum (seats, carpets, trunk)",
      "Dashboard & console cleaning",
      "Leather conditioning / fabric shampooing",
      "Interior glass cleaning",
      "Air freshener & odor treatment",
    ],
    price: "From $80",
    priceRange: "$80 – $120",
    icon: "Armchair",
  },
  {
    id: "full-detail",
    name: "Full Detail",
    shortDesc: "The complete package",
    description:
      "Our most popular package — combines a full exterior wash with a deep interior detail for a showroom-level finish inside and out.",
    includes: [
      "Everything in Exterior Wash",
      "Everything in Interior Detail",
      "Engine bay wipe-down",
      "Trim restoration",
      "Final inspection & touch-up",
    ],
    price: "From $150",
    priceRange: "$150 – $220",
    icon: "Sparkles",
    popular: true,
  },
  {
    id: "paint-correction",
    name: "Paint Correction",
    shortDesc: "Remove swirls & scratches",
    description:
      "Clay bar decontamination, machine polishing to remove swirl marks, light scratches, and oxidation. Restore your paint to a mirror-like finish.",
    includes: [
      "Clay bar treatment",
      "Single or multi-stage polish",
      "Swirl & scratch removal",
      "Paint sealant application",
      "Final wipe-down & inspection",
    ],
    price: "From $200",
    priceRange: "$200 – $400",
    icon: "PaintBucket",
  },
  {
    id: "ceramic-coating",
    name: "Ceramic Coating",
    shortDesc: "Long-lasting protection",
    description:
      "Professional-grade ceramic coating application for ultimate paint protection. Includes full surface prep, paint correction, and multi-layer coating.",
    includes: [
      "Full paint decontamination",
      "Single-stage paint correction",
      "Ceramic coating application (2 layers)",
      "24-hour curing period",
      "Aftercare kit included",
    ],
    price: "From $350",
    priceRange: "$350 – $700",
    icon: "Shield",
  },
  {
    id: "fleet-packages",
    name: "Fleet Packages",
    shortDesc: "Custom pricing for businesses",
    description:
      "Discounted packages for businesses with 3 or more vehicles. We'll create a custom schedule and pricing plan that works for your fleet.",
    includes: [
      "Custom service packages",
      "Scheduled recurring visits",
      "Volume discounts",
      "Priority booking",
      "Dedicated account manager",
    ],
    price: "Contact Us",
    priceRange: "Custom Quote",
    icon: "Truck",
  },
];

export const addOns = [
  { name: "Pet Hair Removal", price: "$30+" },
  { name: "Engine Bay Cleaning", price: "$40+" },
  { name: "Headlight Restoration", price: "$50/pair" },
  { name: "Odor Elimination (Ozone)", price: "$60+" },
  { name: "Windshield Water Repellent", price: "$25" },
  { name: "Leather Deep Conditioning", price: "$35+" },
];
