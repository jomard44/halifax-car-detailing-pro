import { Star } from "lucide-react";
import { motion } from "framer-motion";

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-md p-6 md:p-8 flex flex-col"
    >
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-gray-700 leading-relaxed flex-1 italic">
        &ldquo;{testimonial.text}&rdquo;
      </p>
      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="font-semibold text-brand-dark">{testimonial.name}</p>
        <p className="text-sm text-gray-500">{testimonial.date}</p>
      </div>
    </motion.div>
  );
}
