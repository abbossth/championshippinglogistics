"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";
import { Testimonial } from "@/types";
import { IMAGES } from "@/constants/images";

type TestimonialWithAvatar = Testimonial & { avatar: string };

const testimonials: TestimonialWithAvatar[] = [
  {
    name: "Michael Johnson",
    location: "Los Angeles, CA → New York, NY",
    rating: 5,
    review: "Champion Shipping was phenomenal! They shipped my BMW across the country in just 6 days. The driver was professional, communicated every step of the way, and the car arrived in perfect condition. Will definitely use them again.",
    date: "2024-05-12",
    vehicle: "2022 BMW 5 Series",
    verified: true,
    source: "google",
    avatar: IMAGES.avatars.male1,
  },
  {
    name: "Sarah Williams",
    location: "Chicago, IL → Miami, FL",
    rating: 5,
    review: "I was nervous about shipping my Tesla for the first time, but Champion Shipping made the entire process incredibly easy. Got constant updates via text, and my car arrived 2 days early. Outstanding service!",
    date: "2024-04-28",
    vehicle: "2023 Tesla Model 3",
    verified: true,
    source: "google",
    avatar: IMAGES.avatars.female1,
  },
  {
    name: "David Chen",
    location: "Seattle, WA → Dallas, TX",
    rating: 5,
    review: "Used Champion for a military PCS move. They handled everything professionally and gave us a military discount. The process was smooth from booking to delivery. Highly recommend to all service members.",
    date: "2024-03-15",
    vehicle: "2021 Toyota Tacoma",
    verified: true,
    source: "trustpilot",
    avatar: IMAGES.avatars.male2,
  },
  {
    name: "Emily Rodriguez",
    location: "Phoenix, AZ → Boston, MA",
    rating: 5,
    review: "Best auto transport experience ever! I've shipped cars before with other companies and it was always stressful. Champion Shipping was transparent about pricing, kept me informed, and delivered on time.",
    date: "2024-06-01",
    vehicle: "2020 Honda CR-V",
    verified: true,
    source: "google",
    avatar: IMAGES.avatars.female2,
  },
  {
    name: "James Thompson",
    location: "Atlanta, GA → Las Vegas, NV",
    rating: 5,
    review: "I needed to ship my classic Mustang and was very particular about the enclosed transport. Champion Shipping connected me with a fantastic carrier. The car arrived immaculate. Couldn't be happier!",
    date: "2024-05-20",
    vehicle: "1969 Ford Mustang (Classic)",
    verified: true,
    source: "trustpilot",
    avatar: IMAGES.avatars.male3,
  },
  {
    name: "Amanda Foster",
    location: "Denver, CO → Charlotte, NC",
    rating: 5,
    review: "Exceptional company! Fair pricing, no hidden fees, and professional service from start to finish. My SUV was picked up on the exact day promised and delivered safely. 10/10 would recommend.",
    date: "2024-04-10",
    vehicle: "2022 Ford Explorer",
    verified: true,
    source: "google",
    avatar: IMAGES.avatars.female3,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Star className="w-4 h-4 fill-blue-700" />
            Customer Reviews
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Are Saying
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Over 5,000 vehicles delivered. Here's what real customers say about their experience with Champion Shipping Logistics.
          </p>
          <div className="flex items-center justify-center gap-3 mt-5">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
            </div>
            <span className="font-bold text-gray-900 text-lg">4.9</span>
            <span className="text-gray-500">average from 500+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative"
            >
              <Quote className="absolute top-4 right-5 w-8 h-8 text-blue-100" />
              <div className="flex items-start justify-between mb-4">
                <div>
                  <StarRating rating={t.rating} />
                  <div className="flex items-center gap-2 mt-2">
                    {t.source === "google" && (
                      <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">Google Review</span>
                    )}
                    {t.source === "trustpilot" && (
                      <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">Trustpilot</span>
                    )}
                    {t.verified && (
                      <span className="text-xs text-gray-400">✓ Verified</span>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">&ldquo;{t.review}&rdquo;</p>
              <div className="border-t border-gray-100 pt-4 flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-blue-100">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="40px" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-xs text-blue-600 mt-0.5">{t.location}</div>
                  {t.vehicle && <div className="text-xs text-gray-400 mt-0.5">{t.vehicle}</div>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="/reviews" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors">
            View all customer reviews →
          </a>
        </div>
      </div>
    </section>
  );
}
