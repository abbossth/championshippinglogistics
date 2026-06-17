"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Phone, ArrowRight, CheckCircle, Shield, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/constants/site";
import { IMAGES } from "@/constants/images";
import QuoteForm from "@/components/sections/QuoteForm";

const trustBadges = [
  "FMCSA Licensed Broker",
  "5,000+ Vehicles Shipped",
  "All 50 States",
  "4.9★ Average Rating",
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[92vh] flex items-center">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={IMAGES.heroBg}
          alt="Auto transport trucks on highway"
          fill
          priority
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Deep blue gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/97 via-blue-950/90 to-blue-900/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent" />
      </div>

      {/* Subtle grid texture */}
      <div className="absolute inset-0 z-[1] opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ── Left Column ── */}
          <div>
            {/* Live badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-blue-200 px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm"
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              FMCSA Licensed Auto Transport Broker · MC1583725
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-[3.5rem] font-black text-white leading-[1.1] mb-6"
            >
              Reliable Auto Transport
              <span className="block text-blue-400 mt-1">Across the United States</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-blue-100/80 mb-8 leading-relaxed max-w-lg"
            >
              We connect you with the nation&apos;s best vetted auto transport carriers. Safe, affordable, and door-to-door vehicle shipping — all 50 states.
            </motion.p>

            {/* Feature list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-3 mb-8"
            >
              {[
                "No upfront payment required",
                "Free, no-obligation quotes",
                "Vetted carrier network",
                "Real-time shipment updates",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-blue-100/80">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <Button asChild size="lg" className="bg-blue-500 hover:bg-blue-400 text-white font-bold text-base px-8 h-14 shadow-2xl shadow-blue-500/30 w-full sm:w-auto rounded-xl">
                <Link href="/get-quote">
                  Get Free Quote <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white font-bold text-base px-8 h-14 w-full sm:w-auto rounded-xl backdrop-blur-sm">
                <a href={`tel:${SITE_CONFIG.phoneRaw}`}>
                  <Phone className="mr-2 w-5 h-5" />
                  {SITE_CONFIG.phone}
                </a>
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              {trustBadges.map((badge) => (
                <span key={badge} className="flex items-center gap-1.5 text-xs text-blue-200/70 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                  <Shield className="w-3 h-3" />
                  {badge}
                </span>
              ))}
            </motion.div>
          </div>

          {/* ── Right Column — Quote Card ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:pl-4"
          >
            {/* Truck image strip above card */}
            <div className="relative h-36 rounded-2xl overflow-hidden mb-4 shadow-2xl">
              <Image
                src={IMAGES.heroTruck}
                alt="Auto transport carrier truck"
                fill
                priority
                quality={80}
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/30" />
              <div className="absolute inset-0 flex items-center px-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/80 backdrop-blur flex items-center justify-center flex-shrink-0">
                    <Truck className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">Door-to-Door Service</div>
                    <div className="text-blue-200 text-xs">All 50 states · Fully insured carriers</div>
                  </div>
                </div>
                <div className="ml-auto flex gap-6 text-center">
                  {[{ val: "5K+", lbl: "Shipped" }, { val: "50", lbl: "States" }, { val: "4.9★", lbl: "Rating" }].map(s => (
                    <div key={s.lbl}>
                      <div className="text-white font-black text-lg">{s.val}</div>
                      <div className="text-blue-200 text-xs">{s.lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quote Form Card */}
            <div className="bg-white rounded-2xl shadow-2xl p-7 border border-white/20">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900">Get Your Free Quote</h2>
                <p className="text-sm text-gray-500 mt-0.5">We respond within 1–2 business hours</p>
              </div>
              <QuoteForm compact />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
