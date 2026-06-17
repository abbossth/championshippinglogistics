"use client";

import { motion } from "framer-motion";
import { ClipboardList, Truck, CheckCircle } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Request a Free Quote",
    description:
      "Fill out our simple quote form with your vehicle details, pickup location, and delivery destination. No commitment required — it's 100% free.",
    color: "blue",
  },
  {
    step: "02",
    icon: Truck,
    title: "We Match You with a Carrier",
    description:
      "Our experienced team reviews your request and connects you with a licensed, vetted carrier from our trusted network. We handle all the paperwork.",
    color: "blue",
  },
  {
    step: "03",
    icon: CheckCircle,
    title: "Your Vehicle is Delivered",
    description:
      "Your vehicle is picked up and delivered door-to-door. You receive real-time updates throughout the journey until safe delivery.",
    color: "blue",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Simple Process
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How Auto Transport Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Shipping your vehicle with Champion Shipping Logistics is simple, transparent, and stress-free. Here&apos;s how it works in 3 easy steps.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 mx-16" style={{ left: "calc(16.67% + 2rem)", right: "calc(16.67% + 2rem)" }} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col items-center text-center relative"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-blue-600 shadow-xl shadow-blue-200 flex items-center justify-center">
                    <step.icon className="w-9 h-9 text-white" />
                  </div>
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center">
                    <span className="text-xs font-black text-blue-600">{step.step}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed max-w-xs">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <a href="/how-it-works" className="text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors">
            Learn more about our process →
          </a>
        </div>
      </div>
    </section>
  );
}
