import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-white py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold text-lg">Mobile Car Detailing Pro</p>
            <p className="text-blue-200 text-sm">
              Professional mobile detailing in Halifax, NS
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-blue-200">
            <a
              href="tel:+19024035440"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" /> (902) 403-5440
            </a>
            <a
              href="mailto:Lazginali68@gmail.com"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" /> Lazginali68@gmail.com
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Halifax, NS
            </span>
          </div>
        </div>
        <div className="border-t border-white/20 mt-8 pt-6 text-center text-xs text-blue-200">
          &copy; {new Date().getFullYear()} Mobile Car Detailing Pro
        </div>
      </div>
    </footer>
  );
}
