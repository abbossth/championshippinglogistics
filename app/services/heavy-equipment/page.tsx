import type { Metadata } from "next";
import { CheckCircle, Construction } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "Heavy Equipment Shipping – Construction & Farm Equipment Transport",
  description: "Champion Shipping Logistics arranges transport for construction equipment, agricultural machinery, forklifts, excavators, and oversized loads across the United States.",
  path: "/services/heavy-equipment",
});

export default function HeavyEquipmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Heavy Equipment Shipping", "Transport for construction, agricultural, and oversized equipment.", "/services/heavy-equipment")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Services", url: "/services" }, { name: "Heavy Equipment", url: "/services/heavy-equipment" }])) }} />

      <section className="bg-gradient-to-br from-orange-900 to-blue-900 py-20">
        <div className="container mx-auto px-4 text-white text-center">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Heavy Equipment Shipping</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">Expert transport for construction equipment, agricultural machinery, forklifts, excavators, cranes, and oversized loads across all 50 states.</p>
          <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-8">
            <Link href="/get-quote">Get Heavy Equipment Quote</Link>
          </Button>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">Specialized Heavy Equipment Transport</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>Moving heavy or oversized equipment requires specialized carriers and permits. Our network includes carriers with flatbed trailers, step-deck trailers, lowboy trailers, and RGN (Removable Gooseneck) trailers for all types of heavy machinery.</p>
                <p>We handle all permit requirements, route surveys, and escort arrangements for oversize/overweight loads, ensuring legal and safe transport.</p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2">
                {["Excavators", "Bulldozers", "Forklifts", "Cranes", "Tractors", "Combine harvesters", "Skid steers", "Dump trucks", "Concrete mixers", "Generators"].map(item => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-orange-50 rounded-2xl p-8">
              <h3 className="font-bold text-gray-900 text-lg mb-5">What We Handle</h3>
              {[
                { t: "Construction Equipment", d: "Excavators, bulldozers, cranes, concrete mixers, dump trucks" },
                { t: "Agricultural Machinery", d: "Tractors, combine harvesters, plows, balers, irrigation equipment" },
                { t: "Industrial Equipment", d: "Forklifts, generators, compressors, manufacturing machinery" },
                { t: "Oversized Loads", d: "Equipment exceeding standard legal dimensions requiring special permits and escorts" },
              ].map(({ t, d }) => (
                <div key={t} className="mb-4 p-4 bg-white rounded-xl border border-gray-100">
                  <div className="font-bold text-gray-900 text-sm mb-1">{t}</div>
                  <div className="text-gray-600 text-xs">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
