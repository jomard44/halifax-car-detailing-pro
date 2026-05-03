import {
  Droplets,
  Armchair,
  Sparkles,
  PaintBucket,
  Shield,
  Truck,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import Button from "./Button";

const iconMap = {
  Droplets,
  Armchair,
  Sparkles,
  PaintBucket,
  Shield,
  Truck,
};

export default function ServiceCard({ service, index = 0 }) {
  const Icon = iconMap[service.icon] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-6 md:p-8 flex flex-col ${
        service.popular ? "ring-2 ring-brand-accent" : ""
      }`}
    >
      {service.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-accent text-white text-xs font-bold px-4 py-1 rounded-full">
          Most Popular
        </span>
      )}
      <div className="w-14 h-14 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-4">
        <Icon className="w-7 h-7 text-brand-primary" />
      </div>
      <h3 className="text-xl font-bold text-brand-primary mb-2">
        {service.name}
      </h3>
      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
        {service.description}
      </p>
      <ul className="space-y-2 mb-6 flex-1">
        {service.includes.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-sm text-gray-700"
          >
            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-auto">
        <p className="text-2xl font-bold text-brand-dark mb-4">
          {service.price}
          {service.priceRange !== service.price && (
            <span className="text-sm font-normal text-gray-500 ml-2">
              {service.priceRange}
            </span>
          )}
        </p>
        <Button
          to="/contact"
          variant={service.popular ? "primary" : "secondary"}
          className="w-full"
        >
          {service.price === "Contact Us" ? "Get a Quote" : "Book This Service"}
        </Button>
      </div>
    </motion.div>
  );
}
