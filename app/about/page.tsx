import type { Metadata } from "next";
import Image from "next/image";
import { Shield, Award, Users, TrendingUp, CheckCircle } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { SITE_CONFIG } from "@/constants/site";
import { breadcrumbSchema } from "@/lib/schema";
import { IMAGES } from "@/constants/images";

export const metadata: Metadata = genMeta({
  title: "About Us – Licensed Auto Transport Broker",
  description:
    "Learn about Champion Shipping Logistics LLC – a trusted FMCSA-licensed auto transport broker with over 6 years of experience connecting customers with vetted carriers across all 50 states.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "About Us", url: "/about" }])) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-20 md:py-28">
        <div className="container mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            <Shield className="w-4 h-4" />
            FMCSA Licensed Auto Transport Broker
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-5 leading-tight">About Champion<br />Shipping Logistics</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            A trusted partner in auto transport since {SITE_CONFIG.foundedYear}. We are not a carrier — we are your dedicated logistics advocate, connecting you with the best carriers in the nation.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { val: "5,000+", label: "Vehicles Transported" },
              { val: "6+", label: "Years in Business" },
              { val: "50", label: "States Covered" },
              { val: "4.9★", label: "Average Rating" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-black text-blue-600 mb-1">{s.val}</div>
                <div className="text-gray-600 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Champion Shipping Logistics LLC was founded in {SITE_CONFIG.foundedYear} with a single mission: to make auto transport easy, transparent, and reliable for every customer across America.
                </p>
                <p>
                  As an <strong className="text-gray-900">FMCSA-licensed auto transport broker</strong>, we specialize in connecting vehicle owners, dealerships, and businesses with the most trusted carriers in our extensive network. Unlike carriers, our role is to advocate for <em>you</em> — ensuring you get the best pricing, highest safety standards, and most reliable service available.
                </p>
                <p>
                  Over the years, we&apos;ve helped thousands of customers ship vehicles coast to coast, including daily drivers, luxury cars, classic automobiles, motorcycles, and heavy equipment. Our team brings decades of combined logistics experience to every shipment.
                </p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden bg-blue-50">
              <div className="relative h-64 lg:h-full min-h-[320px]">
                <Image
                  src={IMAGES.aboutLogistics}
                  alt="Champion Shipping Logistics team at work"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 via-blue-900/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-bold text-white mb-4 text-lg">Why We&apos;re Different</h3>
                {[
                  { icon: Shield, text: "FMCSA-licensed broker — fully compliant and accountable" },
                  { icon: Users, text: "Vetted carrier network with verified insurance and DOT authority" },
                  { icon: Award, text: "Transparent pricing with zero hidden fees" },
                  { icon: TrendingUp, text: "Real-time shipment updates and dedicated support" },
                  { icon: CheckCircle, text: "Customer-first approach on every single shipment" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-3 mb-3">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/80 backdrop-blur flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5 text-white" />
                    </div>
                    <p className="text-blue-100 text-sm leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Broker vs Carrier */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Broker vs. Carrier: What&apos;s the Difference?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Understanding the distinction helps you make a smarter shipping decision.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-600 text-white rounded-2xl p-7">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5" /> Auto Transport Broker (Us)
              </h3>
              <ul className="space-y-3">
                {[
                  "We shop your shipment across hundreds of carriers",
                  "You get competitive pricing from multiple options",
                  "We handle all paperwork and coordination",
                  "We vet every carrier for insurance and safety",
                  "We advocate for you if any issues arise",
                  "FMCSA-licensed and regulated",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-blue-100">
                    <CheckCircle className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-7 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-gray-400" /> Direct Carrier
              </h3>
              <ul className="space-y-3">
                {[
                  "Only their own trucks available",
                  "Limited geographic coverage",
                  "Pricing not always competitive",
                  "No intermediary to resolve disputes",
                  "May not serve your specific route",
                  "You handle all coordination yourself",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded-full border-2 border-gray-300 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center mb-5">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To provide every customer with a safe, transparent, and stress-free auto transport experience by leveraging our trusted carrier network, industry expertise, and unwavering commitment to service excellence.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-gray-900 flex items-center justify-center mb-5">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted auto transport broker in the United States — known for honesty, reliability, and the highest standard of customer care in the industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
