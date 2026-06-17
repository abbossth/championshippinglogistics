"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  Truck,
  Shield,
  Clock,
  Star,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG, NAV_LINKS } from "@/constants/site";
import { cn } from "@/lib/utils";

const serviceLinks = [
  { label: "Open Car Transport", href: "/services/open-transport", icon: Truck, desc: "Standard transport, best value" },
  { label: "Enclosed Transport", href: "/services/enclosed-transport", icon: Shield, desc: "Premium protection for luxury vehicles" },
  { label: "Motorcycle Shipping", href: "/services/motorcycle-shipping", icon: Truck, desc: "Secure motorcycle transport" },
  { label: "Heavy Equipment", href: "/services/heavy-equipment", icon: Truck, desc: "Construction & farm equipment" },
  { label: "Door-to-Door", href: "/services/door-to-door", icon: Star, desc: "Pickup & delivery to your location" },
  { label: "Expedited Shipping", href: "/services/expedited", icon: Clock, desc: "Priority fast delivery" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-blue-900 text-white py-2 px-4 hidden md:block">
        <div className="container mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <span className="text-blue-200">{SITE_CONFIG.fmcsaLicense} | {SITE_CONFIG.dotNumber}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-blue-200 hover:text-white transition-colors">
              {SITE_CONFIG.email}
            </a>
            <span className="text-blue-700">|</span>
            <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="flex items-center gap-1 font-semibold hover:text-blue-200 transition-colors">
              <Phone className="w-3.5 h-3.5" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <motion.header
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={cn(
          "sticky top-0 z-50 transition-all duration-300 bg-white",
          isScrolled ? "shadow-md border-b border-gray-100" : "border-b border-gray-200"
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 group-hover:bg-blue-700 transition-colors shadow-md">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-gray-900 text-lg leading-tight block">Champion Shipping</span>
                <span className="text-xs text-blue-600 font-medium block -mt-0.5">Logistics LLC</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link href="/" className={cn("px-3 py-2 text-sm font-medium rounded-lg transition-colors", pathname === "/" ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50")}>
                Home
              </Link>

              {/* Services Mega Menu */}
              <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                <button className={cn("flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors", pathname.startsWith("/services") ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50")}>
                  Services <ChevronDown className={cn("w-4 h-4 transition-transform", servicesOpen && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[520px] bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50"
                    >
                      <div className="grid grid-cols-2 gap-2">
                        {serviceLinks.map((s) => (
                          <Link key={s.href} href={s.href} className="flex items-start gap-3 p-3 rounded-xl hover:bg-blue-50 transition-colors group">
                            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-100 group-hover:bg-blue-600 transition-colors flex items-center justify-center mt-0.5">
                              <s.icon className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">{s.label}</div>
                              <div className="text-xs text-gray-500 mt-0.5">{s.desc}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <Link href="/services" className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1">
                          View all services →
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {[
                { label: "How It Works", href: "/how-it-works" },
                { label: "Why Choose Us", href: "/why-choose-us" },
                { label: "Reviews", href: "/reviews" },
                { label: "Blog", href: "/blog" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link key={link.href} href={link.href} className={cn("px-3 py-2 text-sm font-medium rounded-lg transition-colors", pathname === link.href ? "text-blue-600 bg-blue-50" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50")}>
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.phone}
              </a>
              <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all font-semibold">
                <Link href="/get-quote">Get Free Quote</Link>
              </Button>
            </div>

            {/* Mobile Toggle */}
            <div className="lg:hidden flex items-center gap-2">
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-600 text-white">
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white z-50 overflow-y-auto lg:hidden shadow-2xl"
            >
              <div className="p-5">
                <div className="flex items-center justify-between mb-6">
                  <Link href="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                      <Truck className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-gray-900">Champion Shipping</span>
                  </Link>
                  <button onClick={() => setMobileOpen(false)} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white mb-4 font-semibold">
                  <Link href="/get-quote" onClick={() => setMobileOpen(false)}>Get Free Quote</Link>
                </Button>

                <nav className="space-y-1">
                  {[
                    { label: "Home", href: "/" },
                    { label: "Services", href: "/services" },
                    { label: "Open Car Transport", href: "/services/open-transport", indent: true },
                    { label: "Enclosed Transport", href: "/services/enclosed-transport", indent: true },
                    { label: "Motorcycle Shipping", href: "/services/motorcycle-shipping", indent: true },
                    { label: "Heavy Equipment", href: "/services/heavy-equipment", indent: true },
                    { label: "Door-to-Door Shipping", href: "/services/door-to-door", indent: true },
                    { label: "Expedited Shipping", href: "/services/expedited", indent: true },
                    { label: "How It Works", href: "/how-it-works" },
                    { label: "Why Choose Us", href: "/why-choose-us" },
                    { label: "Reviews", href: "/reviews" },
                    { label: "Blog", href: "/blog" },
                    { label: "About Us", href: "/about" },
                    { label: "FAQs", href: "/faqs" },
                    { label: "Contact", href: "/contact" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                        "indent" in link && link.indent ? "ml-4 text-gray-500 hover:text-blue-600 hover:bg-blue-50" : "text-gray-700 hover:text-blue-600 hover:bg-blue-50",
                        pathname === link.href && "text-blue-600 bg-blue-50"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
                  <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="text-xs text-blue-600 font-medium">Call Us</div>
                      <div className="text-sm font-bold text-gray-900">{SITE_CONFIG.phone}</div>
                    </div>
                  </a>
                  <a href={`https://wa.me/${SITE_CONFIG.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-green-50 hover:bg-green-100 transition-colors">
                    <MessageSquare className="w-5 h-5 text-green-600" />
                    <div>
                      <div className="text-xs text-green-600 font-medium">WhatsApp</div>
                      <div className="text-sm font-bold text-gray-900">Chat with us</div>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
