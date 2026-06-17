import type { Metadata } from "next";
import { CheckCircle, Shield, Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "Enclosed Auto Transport – Premium Vehicle Shipping",
  description: "Enclosed auto transport provides maximum protection for luxury, exotic, classic, and high-value vehicles. Champion Shipping Logistics connects you with premium enclosed carriers nationwide.",
  path: "/services/enclosed-transport",
});

export default function EnclosedTransportPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Enclosed Auto Transport", "Premium enclosed vehicle shipping for luxury, exotic, and classic cars.", "/services/enclosed-transport")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Services", url: "/services" }, { name: "Enclosed Transport", url: "/services/enclosed-transport" }])) }} />

      <section className="bg-gradient-to-br from-slate-900 to-blue-900 py-20">
        <div className="container mx-auto px-4 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-5"><Shield className="w-4 h-4" />Premium Protection</div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">Enclosed Auto Transport</h1>
            <p className="text-xl text-blue-100 mb-8">White-glove vehicle shipping with maximum protection. The gold standard for luxury, exotic, classic, and collector vehicles.</p>
            <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-8">
              <Link href="/get-quote">Get Enclosed Transport Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">Maximum Protection for Your Vehicle</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>Enclosed auto transport uses a fully covered, climate-controlled trailer to transport your vehicle, protecting it from weather, road debris, dust, and UV exposure.</p>
                <p>This premium service is designed for vehicles where condition is paramount: luxury sedans, exotic sports cars, rare classics, collector cars, and any high-value vehicle where appearance and safety are non-negotiable.</p>
                <p>Our enclosed carriers are equipped with soft-tie systems, wheel straps, and extra padding to ensure your vehicle is immovably secure throughout the entire journey.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-2xl p-7 text-white">
                <h3 className="font-bold mb-4 text-lg flex items-center gap-2"><Star className="w-5 h-5 text-yellow-400" />Enclosed Transport Includes</h3>
                {["Fully covered trailer — zero weather exposure", "Protection from road debris and dust", "Soft-tie wheel straps for secure loading", "Climate-controlled options available", "Higher insurance coverage limits", "Experienced handlers for premium vehicles", "Dedicated transport (fewer stops)", "GPS tracking throughout journey"].map(item => (
                  <div key={item} className="flex items-center gap-2 mb-2.5">
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                    <span className="text-blue-100 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Who Should Choose Enclosed Transport?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {["Luxury vehicles (BMW, Mercedes, Audi, Lexus)", "Exotic & supercar owners (Ferrari, Lamborghini, McLaren)", "Classic & antique car collectors", "Modified or show vehicles", "Newly purchased vehicles (off the lot)", "Insurance-required shipping", "High-value vehicles over $50,000", "Convertibles & open-top vehicles", "Low-clearance sports cars"].map(item => (
                <div key={item} className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 border border-gray-100">
                  <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Open vs. Enclosed: Which Should You Choose?</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">Both options are safe and professional. Enclosed provides extra protection and peace of mind for vehicles where appearance matters most. Open transport is excellent for everyday vehicles and offers significant cost savings.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-bold">
                <Link href="/get-quote">Get Enclosed Quote</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-bold">
                <Link href="/services/open-transport">Learn About Open Transport</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
