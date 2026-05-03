import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems } from "../data/gallery";
import CTABanner from "../components/sections/CTABanner";

const categories = [
  "All",
  "Exterior",
  "Interior",
  "Paint Correction",
  "Ceramic Coating",
];

export default function Gallery() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <>
      <Helmet>
        <title>Gallery | Halifax Car Detailing Pro</title>
        <meta
          name="description"
          content="See before & after results from our car detailing work in Halifax, NS. Browse exterior, interior, paint correction, and ceramic coating transformations."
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
            Our Work
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-blue-200 max-w-2xl mx-auto"
          >
            Real results from real clients. See the transformations for
            yourself.
          </motion.p>
        </div>
      </section>

      {/* Filter + Gallery */}
      <section className="py-16 md:py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  filter === cat
                    ? "bg-brand-primary text-white shadow-md"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((item) => (
                <GalleryCard key={item.id} item={item} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-12">
              No items in this category yet. Check back soon!
            </p>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
}

function GalleryCard({ item }) {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl shadow-md overflow-hidden group"
    >
      <div className="relative h-56 md:h-64 overflow-hidden">
        <img
          src={showAfter ? item.after : item.before}
          alt={`${item.vehicle} — ${showAfter ? "after" : "before"} ${item.service}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <button
            onClick={() => setShowAfter(false)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
              !showAfter
                ? "bg-brand-dark text-white"
                : "bg-white/80 text-gray-700"
            }`}
          >
            Before
          </button>
          <button
            onClick={() => setShowAfter(true)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
              showAfter
                ? "bg-brand-accent text-white"
                : "bg-white/80 text-gray-700"
            }`}
          >
            After
          </button>
        </div>
        <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
          {item.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-brand-dark">{item.vehicle}</h3>
        <p className="text-sm text-gray-500">{item.service}</p>
      </div>
    </motion.div>
  );
}
