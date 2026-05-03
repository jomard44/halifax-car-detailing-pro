import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#booking", label: "Book Now" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-brand-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">M</span>
            </div>
            <span className="font-bold text-brand-primary text-lg hidden sm:block">
              Mobile Detailing Pro
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+19024035440"
              className="inline-flex items-center gap-2 bg-brand-accent text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-red-700 transition-colors"
            >
              <Phone className="w-4 h-4" />
              (902) 403-5440
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 space-y-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-50 font-medium"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+19024035440"
            className="flex items-center justify-center gap-2 bg-brand-accent text-white font-semibold py-2.5 rounded-lg mt-2"
          >
            <Phone className="w-4 h-4" />
            (902) 403-5440
          </a>
        </div>
      )}
    </nav>
  );
}
