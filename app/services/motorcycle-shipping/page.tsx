import type { Metadata } from "next";
import { CheckCircle, Bike } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "Motorcycle Shipping – Safe Bike Transport Nationwide",
  description: "Champion Shipping Logistics offers safe, affordable motorcycle shipping across all 50 states. Enclosed and open transport options. Get a free motorcycle shipping quote today.",
  path: "/services/motorcycle-shipping",
});

export default function MotorcycleShippingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Motorcycle Shipping", "Safe and secure motorcycle transport across all 50 states.", "/services/motorcycle-shipping")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Services", url: "/services" }, { name: "Motorcycle Shipping", url: "/services/motorcycle-shipping" }])) }} />

      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-white text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-5"><Bike className="w-4 h-4" />Specialized Motorcycle Transport</div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Motorcycle Shipping</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">Safe, affordable motorcycle and powersport transport anywhere in the United States. Secure soft-tie and enclosed crate options.</p>
          <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-8">
            <Link href="/get-quote">Get Motorcycle Shipping Quote</Link>
          </Button>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">Expert Motorcycle Transport</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>Shipping a motorcycle requires specialized knowledge and equipment. Unlike cars, motorcycles must be properly secured to prevent tipping or movement during transport.</p>
                <p>Our vetted motorcycle carriers use wheel chocks, soft tie-downs, and purpose-built crating systems to ensure your bike is completely immobile throughout the journey.</p>
                <p>We transport all types of motorcycles — sport bikes, cruisers, touring bikes, choppers, dirt bikes, ATVs, and scooters.</p>
              </div>
              <div className="mt-6 space-y-2">
                {["Cruisers & touring bikes", "Sport bikes & superbikes", "Choppers & custom builds", "Dirt bikes & off-road vehicles", "ATVs & UTVs", "Scooters & mopeds", "Vintage & collector motorcycles"].map(item => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-blue-50 rounded-2xl p-8">
              <h3 className="font-bold text-gray-900 text-lg mb-5">Our Motorcycle Shipping Methods</h3>
              <div className="space-y-5">
                <div className="bg-white rounded-xl p-5 border border-gray-100">
                  <div className="font-bold text-gray-900 mb-1">Open Transport with Soft Ties</div>
                  <p className="text-gray-600 text-sm leading-relaxed">Your motorcycle is secured with soft-tie wheel straps on an open trailer. Most affordable option, suitable for most bikes in good condition.</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-gray-100">
                  <div className="font-bold text-gray-900 mb-1">Enclosed Crate Shipping</div>
                  <p className="text-gray-600 text-sm leading-relaxed">Your motorcycle is placed in a custom wooden crate inside an enclosed trailer. Maximum protection for vintage, collector, or high-value bikes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
