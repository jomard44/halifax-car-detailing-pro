import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

const areas = [
  "Halifax",
  "Dartmouth",
  "Bedford",
  "Sackville",
  "Cole Harbour",
  "Clayton Park",
  "Fall River",
  "Tantallon",
];

export default function ServiceArea() {
  return (
    <section className="py-16 md:py-24 bg-brand-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Service Area"
          subtitle="We proudly serve the entire Halifax Regional Municipality."
          light
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 md:gap-4"
        >
          {areas.map((area) => (
            <span
              key={area}
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2.5 text-sm font-medium hover:bg-white/20 transition-colors"
            >
              <MapPin className="w-4 h-4" />
              {area}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
