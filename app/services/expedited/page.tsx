import type { Metadata } from "next";
import { CheckCircle, Zap, Clock, Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = genMeta({
  title: "Expedited Auto Transport – Fast Priority Vehicle Shipping",
  description: "Need your car shipped fast? Champion Shipping Logistics offers expedited auto transport with priority scheduling and dedicated carriers. Available nationwide.",
  path: "/services/expedited",
});

export default function ExpeditedPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Expedited Auto Transport", "Priority vehicle shipping with dedicated carriers and fast pickup.", "/services/expedited")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Services", url: "/services" }, { name: "Expedited Shipping", url: "/services/expedited" }])) }} />

      <section className="bg-gradient-to-br from-yellow-900 to-blue-900 py-20">
        <div className="container mx-auto px-4 text-white text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-5"><Zap className="w-4 h-4" />Priority Service</div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Expedited Auto Transport</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">When time is critical, our expedited service prioritizes your shipment with dedicated carriers and the fastest available pickup windows.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-8">
              <Link href="/get-quote">Request Expedited Shipping</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10 font-bold">
              <a href={`tel:${SITE_CONFIG.phoneRaw}`}><Phone className="mr-2 w-4 h-4" />Call Now</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">When You Need It Fast</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>Standard auto transport typically has pickup windows of 1–5 business days. Expedited shipping reduces this to same-day or next-day pickup in most cases, making it ideal for urgent situations.</p>
                <p>We use priority dispatch to assign a dedicated carrier that goes directly to your vehicle and delivers without delays or additional stops common with standard open transport loads.</p>
                <p>Expedited service is available for both open and enclosed transport and covers all 50 states.</p>
              </div>
              <div className="mt-6 space-y-2">
                {["Same-day or next-day pickup available", "Dedicated carrier — no shared loads", "Priority dispatch from our carrier network", "Available 24/7 — weekends included", "Open and enclosed options", "All 50 states coverage", "Real-time tracking and communication"].map(item => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-5">
              <div className="bg-yellow-50 rounded-2xl p-7">
                <h3 className="font-bold text-gray-900 text-lg mb-4">When to Use Expedited Shipping</h3>
                {["Last-minute move or relocation", "Emergency vehicle recovery", "Time-sensitive business needs", "Military deployment or PCS", "Purchasing a vehicle far away", "Insurance claim or rental replacement"].map(item => (
                  <div key={item} className="flex items-center gap-2 mb-3 text-sm text-gray-700">
                    <Clock className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="bg-blue-600 text-white rounded-2xl p-5 text-center">
                <div className="text-lg font-bold mb-1">Need Expedited Now?</div>
                <div className="text-blue-100 text-sm mb-4">Call us directly for the fastest response</div>
                <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm">
                  <Phone className="w-4 h-4" />{SITE_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
