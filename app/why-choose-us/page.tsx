import type { Metadata } from "next";
import { Shield, DollarSign, Clock, HeadphonesIcon, Award, MapPin, CheckCircle, Star } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "Why Choose Champion Shipping Logistics",
  description: "Discover why thousands of customers choose Champion Shipping Logistics LLC for auto transport. FMCSA licensed, transparent pricing, vetted carriers, 24/7 support, all 50 states.",
  path: "/why-choose-us",
});

const reasons = [
  { icon: Shield, title: "FMCSA-Licensed & Fully Compliant", body: "We are a registered auto transport broker with the Federal Motor Carrier Safety Administration (FMCSA). This means we operate under strict federal regulations designed to protect you. Every transaction is transparent, legal, and accountable.", badge: "MC1583725" },
  { icon: Award, title: "Vetted Carrier Network", body: "We don't work with just any carrier. Every carrier in our network is screened for active DOT authority, valid cargo insurance, clean safety records, and professional track records. Your vehicle only moves with carriers we trust.", badge: "500+ Vetted Carriers" },
  { icon: DollarSign, title: "Transparent, All-Inclusive Pricing", body: "When we give you a quote, that's the price you pay. No fuel surcharges, no hidden broker fees, no bait-and-switch pricing. We explain every cost upfront so you can make an informed decision with confidence.", badge: "No Hidden Fees" },
  { icon: Clock, title: "On-Time Pickup & Delivery", body: "We set realistic expectations for both pickup windows and transit times. Our carrier network allows us to find available trucks quickly on popular routes, and we communicate any changes proactively.", badge: "Avg 1-5 Day Pickup" },
  { icon: HeadphonesIcon, title: "Dedicated 24/7 Support", body: "Have a question at 11 PM? Our team is available around the clock via phone, email, and WhatsApp. You'll always reach a real person — not an automated bot — who knows your shipment and can provide real answers.", badge: "Real People, Real Help" },
  { icon: MapPin, title: "All 50 States, Including Hawaii & Alaska", body: "Whether you're shipping from Los Angeles to New York or from Miami to Honolulu, we have the carrier relationships and logistics expertise to make it happen. No route is too long or too complicated.", badge: "Coast to Coast" },
  { icon: Star, title: "4.9-Star Customer Rating", body: "Our track record speaks for itself. With hundreds of verified five-star reviews on Google and Trustpilot, our customers consistently praise our communication, professionalism, and care for their vehicles.", badge: "500+ Reviews" },
  { icon: CheckCircle, title: "No Upfront Payment Required", body: "Most of our bookings require little to no upfront payment. You only pay the bulk of your transport fee at delivery, once you've received your vehicle safely. This protects you as the customer.", badge: "Pay at Delivery" },
];

export default function WhyChooseUsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Why Choose Us", url: "/why-choose-us" }])) }} />

      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Why Choose Champion Shipping?</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">We've built our business on trust, transparency, and results. Here's exactly why thousands of customers choose us for auto transport every year.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center max-w-4xl mx-auto">
            {[{ val: "5,000+", label: "Vehicles Delivered" }, { val: "6+", label: "Years Experience" }, { val: "4.9★", label: "Customer Rating" }, { val: "50", label: "States Served" }].map(s => (
              <div key={s.label}><div className="text-3xl font-black text-blue-600 mb-1">{s.val}</div><div className="text-gray-600 text-sm">{s.label}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((r, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-blue-600 flex items-center justify-center flex-shrink-0 transition-colors">
                    <r.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-bold text-gray-900 text-lg mb-1">{r.title}</h2>
                    <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">{r.badge}</span>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
