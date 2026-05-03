import { Helmet } from "react-helmet-async";
import SectionHeading from "../components/ui/SectionHeading";
import ServiceCard from "../components/ui/ServiceCard";
import CTABanner from "../components/sections/CTABanner";
import { services, addOns } from "../data/services";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Services & Pricing | Halifax Car Detailing Pro</title>
        <meta
          name="description"
          content="View our full range of car detailing services and pricing. Exterior wash, interior detail, paint correction, ceramic coating & fleet packages in Halifax, NS."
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
            Services & Pricing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-blue-200 max-w-2xl mx-auto"
          >
            Choose the package that&apos;s right for your vehicle. All prices
            are starting rates — final pricing depends on vehicle size and
            condition.
          </motion.p>
        </div>
      </section>

      {/* All Services Grid */}
      <section className="py-16 md:py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Add-Ons */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Add-On Services"
            subtitle="Enhance any package with these popular add-ons."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {addOns.map((addon, i) => (
              <motion.div
                key={addon.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between bg-brand-light rounded-xl p-4"
              >
                <span className="flex items-center gap-3 font-medium text-brand-dark">
                  <Plus className="w-5 h-5 text-brand-accent" />
                  {addon.name}
                </span>
                <span className="font-bold text-brand-primary">
                  {addon.price}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
