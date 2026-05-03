import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Award, Leaf, Heart, Wrench } from "lucide-react";
import CTABanner from "../components/sections/CTABanner";

const values = [
  {
    icon: Award,
    title: "Quality First",
    desc: "We never cut corners. Every vehicle gets the same meticulous attention to detail, every time.",
  },
  {
    icon: Leaf,
    title: "Eco-Conscious",
    desc: "We use biodegradable, VOC-free products and water-efficient methods to minimize our environmental impact.",
  },
  {
    icon: Heart,
    title: "Customer Focused",
    desc: "Your satisfaction drives everything we do. We don't stop until your vehicle looks — and feels — perfect.",
  },
  {
    icon: Wrench,
    title: "Expert Trained",
    desc: "Certified in the latest detailing techniques with ongoing training on new products and methods.",
  },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Halifax Car Detailing Pro</title>
        <meta
          name="description"
          content="Learn about Halifax Car Detailing Pro — our story, our values, and why we're the most trusted detailing service in Halifax, NS."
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
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-blue-200 max-w-2xl mx-auto"
          >
            Passion for cars. Commitment to excellence. Based in Halifax.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=600&h=500&fit=crop"
                alt="Car detailing professional at work"
                className="rounded-2xl shadow-lg w-full object-cover h-80 lg:h-96"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Halifax Car Detailing Pro started in 2021 with a simple idea:
                  bring showroom-quality detailing directly to people&apos;s
                  driveways across Halifax. What began as a one-person mobile
                  operation has grown into one of the most trusted detailing
                  services in the HRM.
                </p>
                <p>
                  Founded by a lifelong car enthusiast with professional
                  training in paint correction and ceramic coating application,
                  we combine a genuine passion for vehicles with technical
                  expertise and premium products.
                </p>
                <p>
                  Today, we serve hundreds of happy customers across Halifax,
                  Dartmouth, Bedford, and beyond. Whether it&apos;s a quick wash
                  before a road trip or a full ceramic coating on a brand-new
                  vehicle, we treat every car like it&apos;s our own.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-brand-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-brand-primary" />
                </div>
                <h3 className="font-bold text-brand-dark mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-6">
            Products We Trust
          </h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            We only use products we believe in. Our carefully curated lineup
            features industry-leading brands known for their quality, safety,
            and environmental responsibility.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              "Meguiar's",
              "Chemical Guys",
              "Gyeon",
              "CarPro",
              "Adams Polishes",
            ].map((brand) => (
              <span
                key={brand}
                className="bg-brand-light text-brand-primary font-semibold px-6 py-3 rounded-xl text-sm"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
