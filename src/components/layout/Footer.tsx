import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-dark text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-lg">J</span>
              </div>
              <div className="leading-tight">
                <span className="block font-black text-white text-lg tracking-tight">JAPEX</span>
                <span className="block text-[10px] text-gray-500 uppercase tracking-widest -mt-1">Motors</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Quality pre-owned vehicles, inspected and ready for the road.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Browse Cars", href: "/cars" },
                { label: "Why JAPEX?", href: "/why-japex" },
                { label: "About Us",   href: "/about" },
                { label: "Contact",    href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Body Types */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Browse By Type</h3>
            <ul className="space-y-2.5 text-sm">
              {["SUV", "Sedan", "Hatchback", "Ute", "Wagon", "Coupe"].map((type) => (
                <li key={type}>
                  <Link
                    href={`/cars?body_type=${type}`}
                    className="hover:text-white transition-colors"
                  >
                    {type}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="shrink-0 mt-0.5 text-brand-400" />
                <span>123 Auto Avenue, Kolkata, WB 700001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="shrink-0 text-brand-400" />
                <a href="tel:+91xxxxxxxxxx" className="hover:text-white transition-colors">+91 XX XXXX XXXX</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="shrink-0 text-brand-400" />
                <a href="mailto:hello@japexmotors.com" className="hover:text-white transition-colors">hello@japexmotors.com</a>
              </li>
            </ul>
            <div className="flex gap-3 mt-5">
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <Facebook size={16} className="text-gray-300" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <Instagram size={16} className="text-gray-300" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} JAPEX Motors. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms"   className="hover:text-white transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
