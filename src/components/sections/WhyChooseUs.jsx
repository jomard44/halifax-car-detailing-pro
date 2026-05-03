import { Truck, Heart, Eye, DollarSign } from "lucide-react";

const reasons = [
  {
    icon: Truck,
    title: "Mobile Service",
    desc: "We come to your home or workplace — no need to go anywhere.",
  },
  {
    icon: Heart,
    title: "Reliable & Friendly",
    desc: "Dependable scheduling and a team that treats your car like their own.",
  },
  {
    icon: Eye,
    title: "Attention to Detail",
    desc: "Every corner cleaned, every surface restored to its best.",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    desc: "Professional results at fair, transparent prices.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-3">
            Why Choose Us?
          </h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Convenient. Professional. Reliable.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="text-center p-6 rounded-xl bg-brand-light"
            >
              <div className="w-14 h-14 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <r.icon className="w-7 h-7 text-brand-primary" />
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-2">
                {r.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
