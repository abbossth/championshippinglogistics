import Link from "next/link";
import { Truck, Shield, Bike, Construction, MapPin, Zap, Car, Star, Building2, GraduationCap, Snowflake, TreePalm } from "lucide-react";

const services = [
  { icon: Truck, title: "Open Car Transport", href: "/services/open-transport", desc: "Most affordable option. Ideal for standard vehicles.", color: "blue" },
  { icon: Shield, title: "Enclosed Transport", href: "/services/enclosed-transport", desc: "Maximum protection for luxury, exotic, and classic cars.", color: "indigo" },
  { icon: Bike, title: "Motorcycle Shipping", href: "/services/motorcycle-shipping", desc: "Safe, secure motorcycle and powersport transport.", color: "blue" },
  { icon: Construction, title: "Heavy Equipment", href: "/services/heavy-equipment", desc: "Construction, agricultural, and oversized equipment.", color: "orange" },
  { icon: MapPin, title: "Door-to-Door Shipping", href: "/services/door-to-door", desc: "Convenient pickup and delivery to your exact locations.", color: "green" },
  { icon: Zap, title: "Expedited Shipping", href: "/services/expedited", desc: "Priority service for time-sensitive shipments.", color: "yellow" },
  { icon: Car, title: "Classic Car Transport", href: "/services/enclosed-transport", desc: "White-glove enclosed transport for collector vehicles.", color: "red" },
  { icon: Star, title: "Luxury & Exotic Cars", href: "/services/enclosed-transport", desc: "Premium enclosed service for high-value vehicles.", color: "purple" },
  { icon: Building2, title: "Dealer & Auction Transport", href: "/services/open-transport", desc: "Bulk transport solutions for dealerships and auctions.", color: "blue" },
  { icon: GraduationCap, title: "Student Relocation", href: "/services/open-transport", desc: "Affordable transport for students moving to college.", color: "green" },
  { icon: TreePalm, title: "Snowbird Transport", href: "/services/open-transport", desc: "Seasonal north-south vehicle transport for snowbirds.", color: "teal" },
  { icon: Shield, title: "Military PCS Transport", href: "/services/open-transport", desc: "Trusted vehicle shipping for military relocations.", color: "gray" },
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
  indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
  orange: "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white",
  green: "bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white",
  yellow: "bg-yellow-50 text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white",
  red: "bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white",
  purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
  teal: "bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white",
  gray: "bg-gray-100 text-gray-600 group-hover:bg-gray-600 group-hover:text-white",
};

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Our Services
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Auto Transport Solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From standard sedans to exotic supercars and heavy equipment, we have a transport solution designed for your specific needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((s) => (
            <Link key={s.title} href={s.href} className="group bg-white rounded-2xl p-5 border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-colors ${colorMap[s.color]}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/services" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors">
            Explore all services →
          </Link>
        </div>
      </div>
    </section>
  );
}
