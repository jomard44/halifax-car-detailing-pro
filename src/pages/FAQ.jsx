import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Accordion from "../components/ui/Accordion";
import { faqs } from "../data/content";
import CTABanner from "../components/sections/CTABanner";

export default function FAQ() {
  return (
    <>
      <Helmet>
        <title>FAQ | Halifax Car Detailing Pro</title>
        <meta
          name="description"
          content="Frequently asked questions about our car detailing services in Halifax, NS. Learn about pricing, timing, products, and more."
        />
      </Helmet>

      {/* Page Header */}
      <section className="pt-28 md:pt-36 pb-16 bg-brand-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-blue-200 max-w-2xl mx-auto"
          >
            Got questions? We&apos;ve got answers. If you don&apos;t see what
            you&apos;re looking for, feel free to contact us.
          </motion.p>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-16 md:py-24 bg-brand-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Accordion items={faqs} />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
