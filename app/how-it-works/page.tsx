import type { Metadata } from "next";
import { ClipboardList, Phone, Truck, CheckCircle, FileText, Shield, Clock } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "How Auto Transport Works – Step-by-Step Process",
  description: "Learn exactly how Champion Shipping Logistics works — from getting a free quote to vehicle delivery. Our transparent 5-step process makes auto transport simple and stress-free.",
  path: "/how-it-works",
});

const steps = [
  { n: "01", icon: ClipboardList, title: "Request a Free Quote", color: "blue", desc: "Start by filling out our simple online quote form or calling us directly. Provide your vehicle details, pickup ZIP, delivery ZIP, and preferred transport type. There's no commitment or upfront payment required — it's 100% free." },
  { n: "02", icon: Phone, title: "Receive Your Customized Quote", color: "blue", desc: "Our team reviews your request and contacts you within 1–2 business hours with a personalized, all-inclusive quote. We explain exactly what's included and answer any questions you have about the process, timeline, or pricing." },
  { n: "03", icon: FileText, title: "Book & Sign the Agreement", color: "blue", desc: "Once you're ready to proceed, we confirm your booking and coordinate with our carrier network to find the best available carrier for your specific route. We handle all the paperwork and logistics coordination on your behalf." },
  { n: "04", icon: Truck, title: "Vehicle Pickup & Transport", color: "blue", desc: "The carrier picks up your vehicle within the agreed window. You (or your representative) complete a thorough vehicle inspection and sign the Bill of Lading. Your vehicle is then transported via the agreed transport method with full insurance coverage." },
  { n: "05", icon: CheckCircle, title: "Delivery & Final Inspection", color: "blue", desc: "Upon arrival at the destination, you inspect the vehicle and compare its condition to the Bill of Lading from pickup. If everything checks out, you sign for delivery. Our team follows up to ensure you're completely satisfied with the service." },
];

export default function HowItWorksPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "How It Works", url: "/how-it-works" }])) }} />

      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4">How Auto Transport Works</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Our simple, transparent 5-step process takes the stress out of shipping your vehicle anywhere in the United States.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-10">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-6 md:gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-100">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">STEP {step.n}</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h2>
                  <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="absolute left-8 mt-16 w-0.5 h-10 bg-blue-100 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key details */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Important Details to Know</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "Insurance Coverage", body: "All carriers in our network carry cargo insurance. Your vehicle is covered from pickup to delivery. We verify certificates for every carrier." },
              { icon: Clock, title: "Pickup Windows", body: "Pickup typically happens within 1–5 business days of your first available date. Expedited service is available for faster scheduling." },
              { icon: FileText, title: "Bill of Lading", body: "The Bill of Lading is the legal transport document. Always inspect your vehicle before signing at pickup and delivery." },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
