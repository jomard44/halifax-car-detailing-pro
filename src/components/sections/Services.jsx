import { Droplets, Car, Sparkles, PlusCircle } from "lucide-react";

const services = [
  {
    icon: Car,
    name: "Exterior Detailing",
    desc: "Hand wash, tire & rim cleaning, bug & tar removal, dry, spray wax protection.",
    prices: [
      { vehicle: "Sedan", range: "$60 – $80" },
      { vehicle: "SUV / Truck", range: "$70 – $90" },
      { vehicle: "Large SUV / Van", range: "$90 – $110" },
    ],
  },
  {
    icon: Droplets,
    name: "Interior Detailing",
    desc: "Full vacuum, steam cleaning, wipe down of all surfaces, light stain removal, odor treatment.",
    prices: [
      { vehicle: "Sedan", range: "$80 – $100" },
      { vehicle: "SUV / Truck", range: "$100 – $130" },
      { vehicle: "Large SUV / Van", range: "$130 – $160" },
    ],
  },
  {
    icon: Sparkles,
    name: "Full Detail (Interior + Exterior)",
    desc: "Complete interior + exterior detail with deep cleaning for a like-new finish.",
    prices: [
      { vehicle: "Sedan", range: "$140 – $170" },
      { vehicle: "SUV / Truck", range: "$160 – $200" },
      { vehicle: "Large SUV / Van", range: "$200 – $240" },
    ],
  },
  {
    icon: PlusCircle,
    name: "Add-On Services",
    desc: "Extra services available on top of any package.",
    prices: [
      { vehicle: "Pet Hair Removal", range: "+$20 – $40" },
      { vehicle: "Heavy Stain Removal", range: "+$20 – $50" },
      { vehicle: "Extra Dirty Fee", range: "+$20+" },
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-brand-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-3">
            Our Services &amp; Pricing
          </h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Professional detailing services for every vehicle. Prices may vary
            depending on vehicle condition and size.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((s) => (
            <div
              key={s.name}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-brand-primary/10 rounded-lg flex items-center justify-center mb-4">
                <s.icon className="w-6 h-6 text-brand-primary" />
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-1">
                {s.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                {s.desc}
              </p>
              <ul className="space-y-2">
                {s.prices.map((p) => (
                  <li
                    key={p.vehicle}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-gray-700">{p.vehicle}</span>
                    <span className="font-bold text-brand-accent">
                      {p.range}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
