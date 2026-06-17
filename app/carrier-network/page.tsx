import type { Metadata } from "next";
import { Shield, CheckCircle, Truck, Award } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
  title: "Our Carrier Network – Vetted Auto Transport Carriers",
  description: "Champion Shipping Logistics works with a nationwide network of 500+ FMCSA-registered, fully insured auto transport carriers. Every carrier is vetted for safety, reliability, and professionalism.",
  path: "/carrier-network",
});

export default function CarrierNetworkPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Our Carrier Network</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">We partner with 500+ FMCSA-registered, fully insured carriers across the United States — so you always get the best combination of price, safety, and reliability.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How We Vet Every Carrier</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Not every carrier makes it into our network. We maintain strict vetting standards to ensure only qualified, professional carriers handle your vehicle.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {[
              { icon: Shield, title: "Active DOT & MC Authority", body: "Every carrier must hold active FMCSA authority with no lapses or outstanding violations. We verify this before every assignment." },
              { icon: Award, title: "Minimum $100K Cargo Insurance", body: "All carriers in our network carry a minimum of $100,000 in cargo insurance to protect your vehicle during transport." },
              { icon: CheckCircle, title: "Clean Safety Record", body: "We review FMCSA safety data, inspection history, and crash records. Carriers with poor safety ratings are excluded from our network." },
              { icon: Truck, title: "Verified Equipment", body: "Carriers must operate well-maintained, properly equipped transport trailers suited to the vehicles they move." },
              { icon: Shield, title: "Professional References", body: "We verify carrier reputation through industry references, customer feedback, and performance history on previous shipments." },
              { icon: CheckCircle, title: "Ongoing Performance Monitoring", body: "We don't just vet carriers once — we continuously monitor performance and remove carriers who fail to meet our standards." },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1.5">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-3">Are You a Carrier Looking to Join Our Network?</h2>
            <p className="text-blue-100 mb-5 max-w-lg mx-auto">If you operate a licensed, insured auto transport company and want access to consistent freight, contact our carrier relations team.</p>
            <a href="mailto:carriers@championshippinglogistics.com" className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors">
              carriers@championshippinglogistics.com
            </a>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
