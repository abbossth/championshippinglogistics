import type { Metadata } from "next";
import { CheckCircle, Truck, DollarSign, Clock, Shield } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "Open Car Transport – Affordable Vehicle Shipping",
  description: "Open car transport is the most affordable auto shipping method. Champion Shipping Logistics offers nationwide open transport for all vehicles. Get a free quote today.",
  path: "/services/open-transport",
});

const faqs = [
  { question: "Is open transport safe for my car?", answer: "Yes. Open transport is how the vast majority of vehicles are shipped in the US — including new cars from manufacturers to dealerships. The carriers are professional and your vehicle is insured during transit." },
  { question: "What types of vehicles use open transport?", answer: "Open transport is suitable for most standard vehicles: sedans, SUVs, trucks, minivans, crossovers, and more. If you have a luxury, exotic, or classic vehicle, enclosed transport may be recommended." },
  { question: "How long does open transport take?", answer: "Transit times depend on distance. Short hauls (under 500 miles) take 1–3 days. Cross-country routes typically take 7–10 days." },
];

export default function OpenTransportPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema("Open Car Transport", "Affordable open auto transport across all 50 states.", "/services/open-transport")) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Services", url: "/services" }, { name: "Open Car Transport", url: "/services/open-transport" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-5"><Truck className="w-4 h-4" />Most Popular Service</div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">Open Car Transport</h1>
            <p className="text-xl text-blue-100 mb-8">The most affordable and widely used auto transport method. Safe, reliable, and available coast to coast.</p>
            <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-8">
              <Link href="/get-quote">Get Free Open Transport Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">What Is Open Car Transport?</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>Open car transport is the standard method for shipping vehicles across the United States. Your vehicle is loaded onto an open multi-car trailer — the same type you see on highways carrying brand new vehicles from factories to dealerships.</p>
                <p>It&apos;s the most cost-effective option because carriers can transport multiple vehicles at once, reducing the cost per vehicle. Despite being open to the elements, it is completely safe for the vast majority of vehicles.</p>
                <p>Open transport is ideal for standard vehicles: everyday cars, SUVs, trucks, and minivans. For luxury, exotic, or classic vehicles, we recommend our enclosed transport option.</p>
              </div>
            </div>
            <div className="bg-blue-50 rounded-2xl p-8">
              <h3 className="font-bold text-gray-900 mb-5 text-lg">Open Transport Benefits</h3>
              {[
                "Most affordable auto transport option",
                "Widely available — faster pickup times",
                "Fully insured during transport",
                "Available for all 50 states",
                "Suitable for most vehicle types",
                "Professional, vetted carriers",
                "Real-time shipment updates",
                "Door-to-door service available",
              ].map(item => (
                <div key={item} className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {[
              { icon: DollarSign, title: "Best Price", body: "Open transport is 30–50% cheaper than enclosed. It's the most budget-friendly way to ship your vehicle." },
              { icon: Clock, title: "Fast Availability", body: "Open carriers are more widely available, which means faster pickup windows and shorter booking lead times." },
              { icon: Shield, title: "Fully Insured", body: "Every carrier carries cargo insurance. Your vehicle is protected from pickup to delivery." },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center mb-4"><Icon className="w-5 h-5 text-white" /></div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200"><h2 className="font-bold text-gray-900">Frequently Asked Questions</h2></div>
            <div className="divide-y divide-gray-100">
              {faqs.map((faq, i) => (
                <div key={i} className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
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
