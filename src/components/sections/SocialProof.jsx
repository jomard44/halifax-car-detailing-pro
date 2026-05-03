import { motion } from "framer-motion";
import { Star, Award, Calendar } from "lucide-react";

const stats = [
  { icon: Star, label: "Google Rating", value: "4.9 ★" },
  { icon: Award, label: "Happy Customers", value: "500+" },
  { icon: Calendar, label: "Years in Business", value: "5+" },
];

export default function SocialProof() {
  return (
    <section className="bg-white py-8 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <stat.icon className="w-8 h-8 text-brand-accent" />
              <div>
                <p className="text-2xl font-bold text-brand-dark">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
