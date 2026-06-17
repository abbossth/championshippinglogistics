import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Truck } from "lucide-react";
import { SITE_CONFIG, FOOTER_LINKS } from "@/constants/site";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-white text-lg leading-tight block">Champion Shipping</span>
                <span className="text-xs text-blue-400 block -mt-0.5">Logistics LLC</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Licensed auto transport broker connecting customers with trusted carriers across all 50 states. Fast, safe, and affordable vehicle shipping.
            </p>
            <div className="space-y-3 text-sm">
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
                <Phone className="w-4 h-4 text-blue-400 group-hover:text-blue-300" />
                {SITE_CONFIG.phone}
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
                <Mail className="w-4 h-4 text-blue-400 group-hover:text-blue-300" />
                {SITE_CONFIG.email}
              </a>
              <div className="flex items-start gap-2 text-gray-400">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.address.full}</span>
              </div>
              <div className="flex items-start gap-2 text-gray-400">
                <Clock className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div>{SITE_CONFIG.hours.weekdays}</div>
                  <div>{SITE_CONFIG.hours.saturday}</div>
                  <div>{SITE_CONFIG.hours.sunday}</div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { href: SITE_CONFIG.social.facebook, label: "FB" },
                { href: SITE_CONFIG.social.instagram, label: "IG" },
                { href: SITE_CONFIG.social.twitter, label: "X" },
                { href: SITE_CONFIG.social.linkedin, label: "LI" },
                { href: SITE_CONFIG.social.youtube, label: "YT" },
              ].map(({ href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors text-xs font-bold text-gray-400 hover:text-white">
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-blue-600 group-hover:bg-blue-400 transition-colors flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Our Services</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-blue-600 group-hover:bg-blue-400 transition-colors flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold text-white mt-8 mb-5 text-sm uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-blue-600 group-hover:bg-blue-400 transition-colors flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA / Info */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">Get a Free Quote</h3>
            <p className="text-gray-400 text-sm mb-5 leading-relaxed">
              Ready to ship your vehicle? Get a free, no-obligation quote in minutes. We serve all 50 states.
            </p>
            <Link href="/get-quote" className="inline-flex items-center justify-center w-full px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors shadow-lg text-sm">
              Get Free Quote →
            </Link>

            <div className="mt-6 p-4 bg-gray-900 rounded-xl border border-gray-800">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-green-400 font-medium">Available 24/7 Support</span>
              </div>
              <div className="space-y-2 text-xs text-gray-400">
                <div className="flex items-center justify-between">
                  <span>FMCSA Licensed</span>
                  <span className="text-white font-medium">✓ Verified</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Broker Status</span>
                  <span className="text-white font-medium">✓ Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>States Served</span>
                  <span className="text-white font-medium">All 50</span>
                </div>
              </div>
            </div>

            <div className="mt-4 text-xs text-gray-500 leading-relaxed">
              <strong className="text-gray-400">SMS Disclosure:</strong> By submitting your information you agree to receive SMS and email updates. Msg & data rates may apply. Reply STOP to opt out.{" "}
              <Link href="/sms-terms" className="text-blue-400 hover:text-blue-300 underline">SMS Terms</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved. Licensed Auto Transport Broker. {SITE_CONFIG.dotNumber}
          </p>
          <div className="flex items-center gap-4">
            {FOOTER_LINKS.legal.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
