import type { Metadata } from "next";
import { Phone, Mail, Clock, Shield } from "lucide-react";
import QuoteForm from "@/components/sections/QuoteForm";
import { generateMetadata as genMeta } from "@/lib/seo";
import { SITE_CONFIG } from "@/constants/site";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "Get a Free Auto Transport Quote",
  description:
    "Request a free, no-obligation auto transport quote from Champion Shipping Logistics LLC. Open and enclosed transport available. All 50 states. Fast response within 1–2 hours.",
  path: "/get-quote",
});

export default function GetQuotePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Get Quote", url: "/get-quote" }])) }} />
      <section className="bg-gradient-to-b from-blue-900 to-blue-800 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white mb-12">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-5">
              <Shield className="w-4 h-4" />
              100% Free, No-Obligation Quote
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">Get Your Free Auto Transport Quote</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Fill out the form below and our team will respond within 1–2 business hours with a competitive, transparent price. No surprises, no hidden fees.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 -mt-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-7 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Vehicle Transport Request</h2>
                <p className="text-gray-500 text-sm mb-7">All fields marked with * are required.</p>
                <QuoteForm />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4">Why Choose Champion Shipping?</h3>
                <ul className="space-y-3">
                  {[
                    "Licensed FMCSA auto transport broker",
                    "Fully vetted carrier network",
                    "Transparent, no-hidden-fee pricing",
                    "All 50 states covered",
                    "Real-time shipment tracking updates",
                    "24/7 customer support",
                    "5,000+ vehicles successfully shipped",
                    "4.9★ average customer rating",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-600 rounded-2xl p-5 text-white">
                <h3 className="font-bold mb-4">Need Help Right Now?</h3>
                <div className="space-y-3">
                  <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="flex items-center gap-3 hover:opacity-90 transition-opacity">
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-blue-200">Call Us Directly</div>
                      <div className="font-bold">{SITE_CONFIG.phone}</div>
                    </div>
                  </a>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-3 hover:opacity-90 transition-opacity">
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-blue-200">Email Us</div>
                      <div className="font-semibold text-sm break-all">{SITE_CONFIG.email}</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-blue-200">Office Hours</div>
                      <div className="text-sm">Mon–Fri: 8AM–6PM PST</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3 text-sm">What Happens After You Submit?</h3>
                <ol className="space-y-3">
                  {[
                    { n: "1", text: "Our team reviews your request within minutes." },
                    { n: "2", text: "We match you with the best available carrier." },
                    { n: "3", text: "You receive a detailed quote via phone and email." },
                    { n: "4", text: "Book with confidence — no hidden fees." },
                  ].map((step) => (
                    <li key={step.n} className="flex items-start gap-3 text-sm text-gray-600">
                      <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">{step.n}</div>
                      {step.text}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
