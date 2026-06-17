import type { Metadata } from "next";
import Link from "next/link";
import { Truck, Shield, Bike, Construction, MapPin, Zap, Car, Star, Building2, GraduationCap, Snowflake, Users } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "Auto Transport Services – Open, Enclosed & Specialized",
  description: "Champion Shipping Logistics offers a full range of auto transport services including open transport, enclosed shipping, motorcycle shipping, heavy equipment, door-to-door, and expedited service.",
  path: "/services",
});

const services = [
  { icon: Truck, title: "Open Car Transport", href: "/services/open-transport", desc: "The most affordable and widely used method. Your vehicle is transported on an open multi-car trailer. Perfect for standard vehicles, SUVs, and trucks.", badge: "Most Popular", color: "blue" },
  { icon: Shield, title: "Enclosed Auto Transport", href: "/services/enclosed-transport", desc: "Premium protection for luxury, exotic, classic, or collector vehicles. Your car is transported in a fully enclosed trailer, shielded from weather and road debris.", badge: "Premium", color: "indigo" },
  { icon: Bike, title: "Motorcycle Shipping", href: "/services/motorcycle-shipping", desc: "Specialized transport for motorcycles, sport bikes, cruisers, and powersports. Secure tie-down or enclosed crate options available.", badge: "", color: "blue" },
  { icon: Construction, title: "Heavy Equipment Shipping", href: "/services/heavy-equipment", desc: "Transport for construction equipment, agricultural machinery, forklifts, excavators, and oversized loads requiring specialized trailers.", badge: "", color: "orange" },
  { icon: MapPin, title: "Door-to-Door Shipping", href: "/services/door-to-door", desc: "The most convenient option — your vehicle is picked up and delivered as close to your door as possible. No need to drop off at a terminal.", badge: "", color: "green" },
  { icon: Zap, title: "Expedited Shipping", href: "/services/expedited", desc: "Need your vehicle shipped urgently? Our expedited service prioritizes your shipment with a dedicated carrier and faster pickup windows.", badge: "Fast", color: "yellow" },
  { icon: Car, title: "Classic Car Transport", href: "/services/enclosed-transport", desc: "White-glove enclosed transport for classic, antique, and collector vehicles. Soft ties, extra padding, and experienced handlers.", badge: "", color: "red" },
  { icon: Star, title: "Luxury & Exotic Car Transport", href: "/services/enclosed-transport", desc: "Full enclosed premium service for Ferraris, Lamborghinis, Porsches, Rolls-Royces, and other high-value exotic vehicles.", badge: "", color: "purple" },
  { icon: Building2, title: "Dealer & Auction Transport", href: "/services/open-transport", desc: "Bulk transport solutions for car dealerships, wholesalers, and auto auctions moving multiple vehicles efficiently and cost-effectively.", badge: "", color: "blue" },
  { icon: Users, title: "Military PCS Transport", href: "/services/open-transport", desc: "Trusted, reliable auto transport for military members during PCS moves. We understand military timelines and offer special consideration.", badge: "", color: "gray" },
  { icon: GraduationCap, title: "Student Relocation", href: "/services/open-transport", desc: "Affordable vehicle shipping for students heading to college or moving after graduation. Budget-friendly open transport options.", badge: "", color: "green" },
  { icon: Snowflake, title: "Snowbird Transport", href: "/services/open-transport", desc: "Seasonal north-south vehicle transport for snowbirds heading to warmer climates in winter and back north in spring.", badge: "", color: "teal" },
];

const colorBg: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600", indigo: "bg-indigo-50 text-indigo-600", orange: "bg-orange-50 text-orange-600",
  green: "bg-green-50 text-green-600", yellow: "bg-yellow-50 text-yellow-600", red: "bg-red-50 text-red-600",
  purple: "bg-purple-50 text-purple-600", teal: "bg-teal-50 text-teal-600", gray: "bg-gray-100 text-gray-600",
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Services", url: "/services" }])) }} />

      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Auto Transport Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">From standard sedans to exotic supercars and heavy machinery — we have a transport solution designed for every vehicle and every situation.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <Link key={s.href + s.title} href={s.href} className="group bg-white rounded-2xl p-7 border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all">
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorBg[s.color]} group-hover:bg-blue-600 transition-colors`}>
                    <s.icon className="w-6 h-6 group-hover:text-white transition-colors" />
                  </div>
                  {s.badge && <span className="text-xs bg-blue-600 text-white px-2.5 py-1 rounded-full font-semibold">{s.badge}</span>}
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">{s.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="text-blue-600 text-sm font-semibold group-hover:gap-2 flex items-center gap-1 transition-all">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
