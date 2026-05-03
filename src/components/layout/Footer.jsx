import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-white py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold text-lg">Halifax Car Detailing Pro</p>
            <p className="text-blue-200 text-sm">
              Professional mobile detailing in Halifax, NS
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-blue-200">
            <a
              href="tel:+19025551234"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" /> (902) 555-1234
            </a>
            <a
              href="mailto:info@halifaxdetailing.ca"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" /> info@halifaxdetailing.ca
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Halifax, NS
            </span>
          </div>
        </div>
        <div className="border-t border-white/20 mt-8 pt-6 text-center text-xs text-blue-200">
          &copy; {new Date().getFullYear()} Halifax Car Detailing Pro
        </div>
      </div>
    </footer>
  );
}
