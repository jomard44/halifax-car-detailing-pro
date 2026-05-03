import { motion } from "framer-motion";
import { Leaf, MapPin, ThumbsUp } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

const reasons = [
  {
    icon: Leaf,
    title: "Eco-Friendly Products",
    desc: "We use 100% biodegradable, premium products that are safe for your vehicle and the environment.",
  },
  {
    icon: MapPin,
    title: "Mobile Service",
    desc: "We come to you — home, office, or anywhere in the Halifax Regional Municipality. No need to leave your couch.",
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guaranteed",
    desc: "Not happy? We'll come back and make it right — free of charge. Your satisfaction is our top priority.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why Choose Us"
          subtitle="We're not just another detailing service — here's what sets us apart."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center p-8 rounded-2xl hover:bg-brand-light transition-colors"
            >
              <div className="w-16 h-16 bg-brand-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <r.icon className="w-8 h-8 text-brand-accent" />
              </div>
              <h3 className="text-xl font-bold text-brand-primary mb-3">
                {r.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
