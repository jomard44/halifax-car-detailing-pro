import { ArrowRight, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1600&h=900&fit=crop"
          alt="Freshly detailed car"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/70 to-brand-dark/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-32 w-full">
        <div className="max-w-xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Mobile Car <span className="text-brand-accent">Detailing</span> Pro
          </h1>
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            We bring high-quality car cleaning services directly to your home or
            workplace in Halifax, Dartmouth, Bedford &amp; surrounding areas.
            Your vehicle will look and feel like new — without you having to go
            anywhere.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+19024035440"
              className="inline-flex items-center justify-center gap-2 bg-brand-accent text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-red-700 transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5" />
              Call (902) 403-5440
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-7 py-3.5 rounded-lg hover:bg-white hover:text-brand-dark transition-colors"
            >
              Our Services
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
