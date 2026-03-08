import { Phone, Instagram, Globe } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-dark-light border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-light">
                <span className="text-base font-bold text-white">M</span>
              </div>
              <span className="text-lg font-bold text-white font-[family-name:var(--font-poppins)]">
                {BRAND.name}
                <sup className="text-[9px] ml-0.5">™</sup>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/40">
              Professional doorstep car wash service. We bring our own water and electricity for your convenience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/60">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/60">
              Services
            </h4>
            <ul className="mt-4 space-y-3">
              <li className="text-sm text-white/40">Premium Foam Wash</li>
              <li className="text-sm text-white/40">Interior Deep Cleaning</li>
              <li className="text-sm text-white/40">Dashboard Polish</li>
              <li className="text-sm text-white/40">Tyre & Rim Cleaning</li>
              <li className="text-sm text-white/40">Full Interior Vacuuming</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/60">
              Contact
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`tel:+91${BRAND.phone}`}
                  className="flex items-center gap-2 text-sm text-white/40 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  {BRAND.phone}
                </a>
              </li>
              <li>
                <a
                  href={`https://${BRAND.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/40 transition-colors hover:text-white"
                >
                  <Globe className="h-4 w-4" />
                  {BRAND.website}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/40 transition-colors hover:text-white"
                >
                  <Instagram className="h-4 w-4" />
                  {BRAND.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/5 pt-8 text-center">
          <p className="text-sm text-white/30">
            &copy; 2026 {BRAND.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
