import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-brand-primary text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Get in Touch</h2>
          <p className="text-blue-200 max-w-lg mx-auto">
            Ready for a spotless ride? Give us a call or send an email.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <a
            href="tel:+19025551234"
            className="flex flex-col items-center gap-3 bg-white/10 rounded-xl p-6 hover:bg-white/20 transition-colors"
          >
            <Phone className="w-8 h-8" />
            <span className="font-semibold text-lg">(902) 555-1234</span>
            <span className="text-sm text-blue-200">Call anytime</span>
          </a>

          <a
            href="mailto:info@halifaxdetailing.ca"
            className="flex flex-col items-center gap-3 bg-white/10 rounded-xl p-6 hover:bg-white/20 transition-colors"
          >
            <Mail className="w-8 h-8" />
            <span className="font-semibold">info@halifaxdetailing.ca</span>
            <span className="text-sm text-blue-200">Email us</span>
          </a>

          <div className="flex flex-col items-center gap-3 bg-white/10 rounded-xl p-6">
            <MapPin className="w-8 h-8" />
            <span className="font-semibold">Halifax, NS</span>
            <span className="text-sm text-blue-200">Serving all of HRM</span>
          </div>
        </div>
      </div>
    </section>
  );
}
