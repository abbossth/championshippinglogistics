"use client";

import { motion } from "framer-motion";
import { Shield, Clock, DollarSign, HeadphonesIcon, Award, MapPin } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Licensed & Insured Broker",
    description: "We are a FMCSA-licensed auto transport broker. All carriers in our network are fully insured and vetted for safety and compliance.",
  },
  {
    icon: DollarSign,
    title: "Transparent, No-Hidden-Fee Pricing",
    description: "The price we quote is the price you pay. No surprise fees, no bait-and-switch pricing. Just honest, competitive rates.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery Commitment",
    description: "We set realistic timelines and keep our promises. Most shipments are picked up within 1–5 business days of your first available date.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Customer Support",
    description: "Our team is available around the clock via phone, email, and WhatsApp. Real humans, real answers — no bots or endless hold times.",
  },
  {
    icon: Award,
    title: "Vetted Carrier Network",
    description: "We only work with carriers who pass our strict vetting process: active DOT authority, proper insurance, and verified safety records.",
  },
  {
    icon: MapPin,
    title: "All 50 States Coverage",
    description: "Whether you're shipping across town or coast to coast, we cover all 50 states with competitive rates and reliable service.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Why Champion Shipping
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Thousands Choose Us for Auto Transport
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We&apos;ve built our reputation on trust, transparency, and outstanding service. Here&apos;s what sets us apart from other auto transport companies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all bg-white"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-blue-600 flex items-center justify-center mb-5 transition-colors">
                <r.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{r.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{r.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
