"use client";

import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/constants/site";

const stats = [
  { value: SITE_CONFIG.stats.vehiclesDelivered, label: "Vehicles Delivered", sublabel: "and counting" },
  { value: SITE_CONFIG.stats.states, label: "States Served", sublabel: "Nationwide coverage" },
  { value: SITE_CONFIG.stats.support, label: "Customer Support", sublabel: "Always available" },
  { value: SITE_CONFIG.stats.experience + " Years", label: "Industry Experience", sublabel: "Since 2018" },
];

export default function StatsSection() {
  return (
    <section className="bg-blue-600 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center text-white"
            >
              <div className="text-4xl md:text-5xl font-black mb-1">{stat.value}</div>
              <div className="text-lg font-semibold mb-0.5">{stat.label}</div>
              <div className="text-blue-200 text-sm">{stat.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
