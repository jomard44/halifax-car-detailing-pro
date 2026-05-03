import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";

const items = [
  {
    before:
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=500&fit=crop",
    after:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=500&fit=crop",
    label: "Full Exterior Detail",
  },
  {
    before:
      "https://images.unsplash.com/photo-1583267746897-2cf415887172?w=800&h=500&fit=crop",
    after:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=500&fit=crop",
    label: "Interior Deep Clean",
  },
];

function Slider({ item }) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg group">
      <img
        src={item.after}
        alt={`${item.label} — after`}
        className="w-full h-64 md:h-80 object-cover"
        loading="lazy"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <img
          src={item.before}
          alt={`${item.label} — before`}
          className="w-full h-64 md:h-80 object-cover"
          style={{ minWidth: "100%" }}
          loading="lazy"
        />
      </div>
      {/* Slider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
          <span className="text-brand-dark text-xs font-bold">⇔</span>
        </div>
      </div>
      {/* Range input */}
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        aria-label={`Before/after slider for ${item.label}`}
      />
      {/* Labels */}
      <span className="absolute top-3 left-3 bg-black/60 text-white text-xs font-medium px-3 py-1 rounded-full z-10">
        Before
      </span>
      <span className="absolute top-3 right-3 bg-white/90 text-brand-dark text-xs font-medium px-3 py-1 rounded-full z-10">
        After
      </span>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section className="py-16 md:py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="See the Difference"
          subtitle="Drag the slider to see the transformation. Real results from real clients."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <Slider item={item} />
              <p className="text-center mt-3 font-medium text-brand-primary">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
