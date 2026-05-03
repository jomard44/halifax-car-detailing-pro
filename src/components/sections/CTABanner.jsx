import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";

export default function CTABanner() {
  return (
    <section className="py-16 md:py-24 bg-brand-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready for a Spotless Ride?
          </h2>
          <p className="text-lg md:text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Book your detail today and experience the Halifax Car Detailing Pro
            difference. Your car deserves it.
          </p>
          <Button
            to="/contact"
            className="!bg-white !text-brand-accent hover:!bg-gray-100 !shadow-xl"
          >
            Book Your Detail
            <ArrowRight className="w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
