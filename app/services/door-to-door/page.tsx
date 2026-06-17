import type { Metadata } from "next";
import { CheckCircle, MapPin } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "Door-to-Door Auto Transport – Convenient Vehicle Shipping",
  description: "Door-to-door auto transport means we pick up and deliver your vehicle as close to your home as possible. Champion Shipping Logistics makes car shipping simple and convenient.",
  path: "/services/door-to-door",
});

export default function DoorToDoorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Door-to-Door Auto Transport", "Convenient door-to-door vehicle pickup and delivery service.", "/services/door-to-door")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Services", url: "/services" }, { name: "Door-to-Door", url: "/services/door-to-door" }])) }} />

      <section className="bg-gradient-to-br from-green-900 to-blue-900 py-20">
        <div className="container mx-auto px-4 text-white text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-5"><MapPin className="w-4 h-4" />Maximum Convenience</div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Door-to-Door Auto Transport</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">We pick up your vehicle at your location and deliver it as close to your destination as possible. No terminal drop-offs required.</p>
          <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-8">
            <Link href="/get-quote">Get Door-to-Door Quote</Link>
          </Button>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">The Most Convenient Way to Ship Your Car</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>Door-to-door auto transport means the carrier picks up your vehicle at your home, office, or any address you specify — and delivers it as close to your destination as legally and physically possible.</p>
                <p>In most residential neighborhoods, carriers can drive directly to your street. In some cases with low bridges or narrow roads, they may meet you at a nearby parking lot or accessible location.</p>
                <p>This service eliminates the hassle of dropping off at a terminal and provides the most personalized shipping experience.</p>
              </div>
              <div className="mt-6 space-y-2">
                {["No terminal drop-off required", "Carrier comes to your location", "Delivery as close to your door as possible", "Most convenient option available", "Available for open and enclosed transport", "Real-time pickup and delivery coordination"].map(item => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-green-50 rounded-2xl p-8">
              <h3 className="font-bold text-gray-900 text-lg mb-5">Door-to-Door vs. Terminal</h3>
              <div className="space-y-4">
                <div className="bg-green-600 text-white rounded-xl p-5">
                  <div className="font-bold mb-2">Door-to-Door (Recommended)</div>
                  <ul className="space-y-1 text-green-100 text-sm">
                    <li>✓ Carrier picks up at your address</li>
                    <li>✓ Delivered to your destination address</li>
                    <li>✓ No extra driving required</li>
                    <li>✓ Best for relocation and convenience</li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-5 border border-gray-200">
                  <div className="font-bold mb-2 text-gray-700">Terminal-to-Terminal</div>
                  <ul className="space-y-1 text-gray-500 text-sm">
                    <li>· Drop vehicle at a terminal location</li>
                    <li>· Pick up at destination terminal</li>
                    <li>· May be slightly cheaper on some routes</li>
                    <li>· Less convenient for most customers</li>
                  </ul>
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
