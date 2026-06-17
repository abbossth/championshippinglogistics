import type { Metadata } from "next";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import CTABanner from "@/components/sections/CTABanner";
import { generateMetadata as genMeta } from "@/lib/seo";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "Frequently Asked Questions – Auto Transport",
  description: "Find answers to the most common questions about auto transport, car shipping costs, timelines, broker vs carrier, and how Champion Shipping Logistics works.",
  path: "/faqs",
});

const faqs = [
  { q: "What is an auto transport broker?", a: "An auto transport broker like Champion Shipping Logistics LLC is a licensed intermediary that coordinates vehicle shipments between customers and carriers. We are registered with the FMCSA, manage all the logistics, vet carriers, and ensure your vehicle is transported safely and legally. We do not own trucks — we match you with the best available carrier for your route." },
  { q: "How much does it cost to ship a car?", a: "Auto transport costs vary based on distance, vehicle size, transport type (open vs. enclosed), current fuel prices, route demand, and timing. Typical costs range from $500 for short hauls to $1,500+ for cross-country shipments. Open transport is more affordable; enclosed transport costs 30–50% more but provides greater protection. Contact us for a free, personalized quote." },
  { q: "How long does it take to ship a car?", a: "Transit times depend on the distance. Short routes (under 500 miles) typically take 1–3 days. Medium distances (500–1,500 miles) take 3–5 days. Long distances or coast-to-coast routes take 7–10 days. Pickup usually happens within 1–5 business days of your first available date." },
  { q: "Is my vehicle insured during transport?", a: "Yes. All carriers in our network are required to carry cargo insurance. The carrier's insurance covers your vehicle during transit. We verify insurance certificates for every carrier we work with. We recommend documenting your vehicle's condition with photos before pickup and reviewing the Bill of Lading carefully at delivery." },
  { q: "What is the difference between open and enclosed transport?", a: "Open transport uses an uncovered multi-car trailer — it's the most common and affordable option, ideal for standard vehicles. Enclosed transport uses a fully covered trailer that protects your vehicle from weather and road debris. Enclosed is recommended for luxury, classic, exotic, or high-value vehicles." },
  { q: "Do I need to be present for pickup and delivery?", a: "Ideally, yes — you or an authorized representative should be present at both pickup and delivery to inspect the vehicle and sign the Bill of Lading. If you can't be present, you can designate a trusted person to act on your behalf. We'll coordinate timing with the carrier on your behalf." },
  { q: "Should I clean out my car before shipping?", a: "Yes. Remove all personal belongings from the vehicle before shipping. Carriers are not responsible for items left inside. Keep the gas tank at about 1/4 full. Remove or secure any loose exterior accessories like spoilers or antennae. Document any pre-existing damage with photos." },
  { q: "Can I ship a non-running vehicle?", a: "Yes! We can arrange transport for non-running vehicles. The carrier will need a winch or forklift to load the vehicle, which may add a small surcharge. Please disclose the vehicle's condition when requesting your quote so we can match you with a carrier equipped to handle it." },
  { q: "How do I prepare my car for shipping?", a: "1) Remove personal items. 2) Keep fuel at 1/4 tank. 3) Document existing damage with photos. 4) Disable alarms. 5) Ensure the car is clean for inspection. 6) Note any mechanical issues. 7) Leave a spare key if required by the carrier. 8) Retract any custom antennas or accessories." },
  { q: "What is a Bill of Lading?", a: "A Bill of Lading (BOL) is the official transport contract between you and the carrier. It documents your vehicle's condition at pickup and delivery. Always inspect your vehicle carefully and note any damage on the BOL before signing. The BOL is essential if you need to file an insurance claim." },
  { q: "How far in advance should I book my auto transport?", a: "We recommend booking 1–2 weeks in advance for flexible schedules. For time-sensitive moves or popular routes during peak seasons (spring/summer), booking 2–4 weeks out is ideal. Last-minute shipping is available but may cost more due to limited carrier availability." },
  { q: "Do you ship motorcycles?", a: "Yes! We offer specialized motorcycle shipping services using enclosed crates or soft-tie open trailers designed specifically for motorcycles. Your bike will be secured properly to prevent any movement during transport." },
  { q: "Can you ship to or from Hawaii or Alaska?", a: "Yes, we can facilitate shipping to Hawaii and Alaska. Hawaii transport uses ocean freight (roll-on/roll-off vessels). Alaska shipping uses a combination of rail, truck, and ferry. Timelines and costs are higher than continental US routes. Contact us for specific quotes." },
  { q: "What happens if my vehicle is damaged during transport?", a: "If your vehicle is damaged during transport, note the damage on the Bill of Lading at delivery and do not sign a clean BOL if there is damage. File a claim directly with the carrier's insurance company. As your broker, we will assist you through the claims process and advocate on your behalf." },
  { q: "Can I track my vehicle during transport?", a: "We provide updates at key milestones — pickup confirmation, in-transit updates, and delivery notification. Many of our carriers also offer GPS tracking. We stay in communication throughout the entire process so you always know where your vehicle is." },
  { q: "Is there a deposit required to book?", a: "Our booking process typically requires a deposit or no upfront payment depending on the carrier. The majority of the payment is due at delivery. We will clearly explain all payment terms before you commit to anything." },
  { q: "Do you ship internationally?", a: "Our primary service area is the continental United States, Hawaii, and Alaska. For international shipping to other countries, we can provide referrals to trusted international shipping partners. Contact us to discuss your international transport needs." },
  { q: "What types of vehicles do you transport?", a: "We transport virtually any vehicle: sedans, SUVs, trucks, minivans, luxury cars, exotic vehicles, classic cars, motorcycles, ATVs, golf carts, boats, RVs, and heavy equipment. If it has wheels (or even if it doesn't), we can move it." },
  { q: "Why should I use a broker instead of booking directly with a carrier?", a: "Using a licensed broker like us gives you access to a network of hundreds of vetted carriers, allowing us to find the best combination of price, timeline, and service for your route. We handle all coordination, paperwork, and vetting so you don't have to. Plus, you have an advocate if anything goes wrong." },
  { q: "How do I get started?", a: `Getting started is easy! Fill out our free quote form on our website or call us at (619) 414-4952. Our team will review your information, match you with available carriers, and contact you with a competitive quote — usually within 1–2 business hours.` },
];

export default function FAQsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs.map(f => ({ question: f.q, answer: f.a })))) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "FAQs", url: "/faqs" }])) }} />

      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Everything you need to know about auto transport, our process, and what to expect when shipping your vehicle.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-gray-200 rounded-xl px-5 shadow-sm data-[state=open]:shadow-md transition-shadow">
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline py-5 hover:text-blue-700 transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-5 text-sm">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
