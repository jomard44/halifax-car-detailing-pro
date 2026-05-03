import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import {
  FacebookIcon as Facebook,
  InstagramIcon as Instagram,
} from "../ui/SocialIcons";

const footerLinks = [
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About Us" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

const hours = [
  { day: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
  { day: "Saturday", time: "9:00 AM – 5:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-brand-primary font-bold text-lg">H</span>
              </div>
              <div>
                <span className="font-bold text-lg leading-tight block">
                  Halifax Car
                </span>
                <span className="text-xs text-blue-200 -mt-1 block">
                  Detailing Pro
                </span>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-4">
              Premium mobile car detailing services in Halifax, NS. We bring the
              shine to your doorstep.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-blue-200 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-blue-200">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <a
                  href="tel:+19025551234"
                  className="hover:text-white transition-colors"
                >
                  (902) 555-1234
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-blue-200">
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                <a
                  href="mailto:info@halifaxdetailing.ca"
                  className="hover:text-white transition-colors"
                >
                  info@halifaxdetailing.ca
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-blue-200">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Halifax Regional Municipality, NS</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold text-lg mb-4">Business Hours</h3>
            <ul className="space-y-2">
              {hours.map((h) => (
                <li key={h.day} className="flex items-start gap-3 text-sm">
                  <Clock className="w-4 h-4 mt-0.5 shrink-0 text-blue-200" />
                  <div>
                    <span className="text-white font-medium">{h.day}</span>
                    <br />
                    <span className="text-blue-200">{h.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/20 mt-10 pt-8 text-center text-sm text-blue-200">
          <p>
            &copy; {new Date().getFullYear()} Halifax Car Detailing Pro. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
