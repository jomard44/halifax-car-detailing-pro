import { Droplets, Car, Sparkles } from "lucide-react";

const services = [
  {
    icon: Droplets,
    name: "Exterior Wash",
    desc: "Hand wash, wheel clean, tire shine & window treatment.",
    price: "From $50",
  },
  {
    icon: Car,
    name: "Interior Clean",
    desc: "Full vacuum, dashboard wipe-down, leather care & odor removal.",
    price: "From $80",
  },
  {
    icon: Sparkles,
    name: "Full Detail",
    desc: "Complete interior + exterior for a showroom-level finish.",
    price: "From $150",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-brand-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-3">
            What We Offer
          </h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Professional detailing services for every vehicle and every budget.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
              <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                {s.desc}
              </p>
              <p className="text-brand-accent font-bold">{s.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
