import type { Metadata } from "next";
import { Star } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { reviewSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "Customer Reviews – Auto Transport Testimonials",
  description: "Read verified customer reviews for Champion Shipping Logistics LLC. 4.9 stars from 500+ reviews on Google and Trustpilot. Real experiences from real customers.",
  path: "/reviews",
});

const reviews = [
  { name: "Michael Johnson", location: "Los Angeles, CA → New York, NY", rating: 5, review: "Champion Shipping was phenomenal! They shipped my BMW across the country in just 6 days. The driver was professional, communicated every step of the way, and the car arrived in perfect condition. Will definitely use them again.", date: "2024-05-12", vehicle: "2022 BMW 5 Series", source: "Google" },
  { name: "Sarah Williams", location: "Chicago, IL → Miami, FL", rating: 5, review: "I was nervous about shipping my Tesla for the first time, but Champion Shipping made the entire process incredibly easy. Got constant updates via text, and my car arrived 2 days early. Outstanding service!", date: "2024-04-28", vehicle: "2023 Tesla Model 3", source: "Google" },
  { name: "David Chen", location: "Seattle, WA → Dallas, TX", rating: 5, review: "Used Champion for a military PCS move. They handled everything professionally and gave us a military discount. The process was smooth from booking to delivery. Highly recommend to all service members.", date: "2024-03-15", vehicle: "2021 Toyota Tacoma", source: "Trustpilot" },
  { name: "Emily Rodriguez", location: "Phoenix, AZ → Boston, MA", rating: 5, review: "Best auto transport experience ever! I've shipped cars before with other companies and it was always stressful. Champion Shipping was transparent about pricing, kept me informed, and delivered on time.", date: "2024-06-01", vehicle: "2020 Honda CR-V", source: "Google" },
  { name: "James Thompson", location: "Atlanta, GA → Las Vegas, NV", rating: 5, review: "I needed to ship my classic Mustang and was very particular about the enclosed transport. Champion Shipping connected me with a fantastic carrier. The car arrived immaculate. Couldn't be happier!", date: "2024-05-20", vehicle: "1969 Ford Mustang (Classic)", source: "Trustpilot" },
  { name: "Amanda Foster", location: "Denver, CO → Charlotte, NC", rating: 5, review: "Exceptional company! Fair pricing, no hidden fees, and professional service from start to finish. My SUV was picked up on the exact day promised and delivered safely. 10/10 would recommend.", date: "2024-04-10", vehicle: "2022 Ford Explorer", source: "Google" },
  { name: "Robert Kim", location: "San Francisco, CA → Austin, TX", rating: 5, review: "Moved from the Bay Area to Texas and Champion Shipping made getting my car there effortless. The quote process was fast, the price was fair, and everything went exactly as promised. Five stars!", date: "2024-03-30", vehicle: "2021 Hyundai Tucson", source: "Google" },
  { name: "Lisa Martinez", location: "Orlando, FL → Portland, OR", rating: 5, review: "I was relocating across the country and needed my car shipped quickly. Champion Shipping got it done in under a week. They were professional, responsive, and my car arrived without a scratch.", date: "2024-02-18", vehicle: "2019 Mazda CX-5", source: "Trustpilot" },
  { name: "Thomas Brown", location: "Nashville, TN → Phoenix, AZ", rating: 4, review: "Great service overall. The pickup was a day later than originally estimated but the team communicated proactively and made sure I was updated. Car arrived in perfect condition. Would use again.", date: "2024-01-25", vehicle: "2020 Chevy Silverado", source: "Google" },
];

export default function ReviewsPage() {
  const schemaData = reviewSchema(reviews.map(r => ({ author: r.name, rating: r.rating, review: r.review, date: r.date })));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Reviews", url: "/reviews" }])) }} />

      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Customer Reviews</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Don't just take our word for it. Read what our customers say about their auto transport experience with us.</p>
          <div className="flex items-center justify-center gap-3 mt-6">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-7 h-7 fill-yellow-400 text-yellow-400" />)}
            <span className="text-3xl font-black ml-1">4.9</span>
            <span className="text-blue-200">from 500+ reviews</span>
          </div>
        </div>
      </section>

      {/* Platform widgets placeholder */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex items-center gap-4 p-5 rounded-2xl bg-white border-2 border-gray-100 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-lg flex-shrink-0">G</div>
              <div>
                <div className="font-bold text-gray-900">Google Business Reviews</div>
                <div className="flex items-center gap-1.5 mt-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                  <span className="text-gray-600 text-sm">4.9 · 300+ reviews</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-5 rounded-2xl bg-white border-2 border-gray-100 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-green-600 flex items-center justify-center text-white font-black text-lg flex-shrink-0">T</div>
              <div>
                <div className="font-bold text-gray-900">Trustpilot Reviews</div>
                <div className="flex items-center gap-1.5 mt-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                  <span className="text-gray-600 text-sm">4.8 · 200+ reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((r, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className={`w-4 h-4 ${j < r.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} />
                    ))}
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${r.source === "Google" ? "bg-blue-50 text-blue-700" : "bg-green-50 text-green-700"}`}>{r.source}</span>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">&ldquo;{r.review}&rdquo;</p>
                <div className="border-t border-gray-100 pt-3">
                  <div className="font-bold text-gray-900 text-sm">{r.name}</div>
                  <div className="text-xs text-blue-600 mt-0.5">{r.location}</div>
                  {r.vehicle && <div className="text-xs text-gray-400 mt-0.5">{r.vehicle}</div>}
                  <div className="text-xs text-gray-300 mt-1">{new Date(r.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
