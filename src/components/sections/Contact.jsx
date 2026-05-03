import { Phone, Mail, MapPin, User } from "lucide-react";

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
            Ready for a spotless ride? Call, text, or email anytime to book your
            appointment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="flex flex-col items-center gap-3 bg-white/10 rounded-xl p-6">
            <User className="w-8 h-8" />
            <span className="font-semibold text-lg">Lazgin</span>
            <span className="text-sm text-blue-200">Owner</span>
          </div>

          <a
            href="tel:+19024035440"
            className="flex flex-col items-center gap-3 bg-white/10 rounded-xl p-6 hover:bg-white/20 transition-colors"
          >
            <Phone className="w-8 h-8" />
            <span className="font-semibold text-lg">(902) 403-5440</span>
            <span className="text-sm text-blue-200">Call or text anytime</span>
          </a>

          <a
            href="mailto:Lazginali68@gmail.com"
            className="flex flex-col items-center gap-3 bg-white/10 rounded-xl p-6 hover:bg-white/20 transition-colors"
          >
            <Mail className="w-8 h-8" />
            <span className="font-semibold text-sm">Lazginali68@gmail.com</span>
            <span className="text-sm text-blue-200">Email us</span>
          </a>

          <div className="flex flex-col items-center gap-3 bg-white/10 rounded-xl p-6">
            <MapPin className="w-8 h-8" />
            <span className="font-semibold">Halifax, NS</span>
            <span className="text-sm text-blue-200 text-center">
              Serving Halifax, Dartmouth, Bedford &amp; area
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
