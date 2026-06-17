import type { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = genMeta({
  title: "Refund Policy",
  description: `Refund Policy for ${SITE_CONFIG.name}. Understand our cancellation and refund terms for auto transport services.`,
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">Refund Policy</h1>
        <p className="text-gray-500 mb-8">Last Updated: January 1, 2024</p>

        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 mb-8">
          <p className="text-yellow-900 text-sm"><strong>Important:</strong> {SITE_CONFIG.name} is an auto transport broker. Our refund policy applies to broker service fees. Carrier-specific charges are governed by the carrier&apos;s own policies, which are outlined in your Transport Order Agreement.</p>
        </div>

        <div className="space-y-8 text-gray-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Cancellation Before Carrier Assignment</h2>
            <p>If you cancel your transport order <strong>before a carrier has been dispatched</strong> to your vehicle, you are entitled to a <strong>full refund</strong> of any deposit or broker fee paid.</p>
            <p className="mt-2">To cancel before carrier assignment:</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Contact us immediately at {SITE_CONFIG.phone} or {SITE_CONFIG.email}</li>
              <li>Submit a written cancellation request</li>
              <li>Refunds are processed within 5–10 business days</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Cancellation After Carrier Assignment</h2>
            <p>Once a carrier has been assigned and accepted your transport order, the following applies:</p>
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li><strong>Broker fee</strong>: Non-refundable once carrier dispatch occurs, as services have been rendered in securing the carrier.</li>
              <li><strong>Carrier deposit (if paid)</strong>: Subject to the carrier&apos;s cancellation policy, which varies. Some carriers charge a cancellation fee.</li>
              <li>We will advocate on your behalf with the carrier to minimize any cancellation charges.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Cancellation After Vehicle Pickup</h2>
            <p>Once your vehicle has been picked up and is in transit, <strong>cancellation is not possible</strong>. The transport must be completed. In exceptional circumstances (carrier-initiated cancellation), we will assist in finding an alternative carrier and discuss resolution on a case-by-case basis.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Deposits</h2>
            <p>Some shipments require a deposit at time of booking:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Deposits are fully refundable if cancelled before carrier assignment</li>
              <li>Deposit terms are outlined clearly in your Transport Order Agreement before you commit</li>
              <li>We will always inform you of the deposit amount and refund policy before you pay</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Carrier Cancellations</h2>
            <p>In the rare event that a carrier cancels after accepting your order:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>We will immediately begin searching for a replacement carrier at no additional cost to you</li>
              <li>If a replacement cannot be found within a reasonable timeframe, you may request a full refund</li>
              <li>We will refund all fees paid if we cannot fulfill the service</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. No-Show Policy</h2>
            <p>If no authorized representative is present at the agreed pickup time and the carrier is unable to load the vehicle:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>The carrier may charge a dry-run fee (typically $75–$150)</li>
              <li>A new pickup appointment must be scheduled</li>
              <li>Broker fees already paid are not refundable for no-shows</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Damage Claims – Refund of Transport Fee</h2>
            <p>If your vehicle sustains damage during transport:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Damage claims are filed against the carrier&apos;s cargo insurance — NOT the broker</li>
              <li>The transport fee is not automatically refunded due to damage</li>
              <li>We will assist you throughout the claims process</li>
              <li>In cases of egregious carrier failure, we will consider partial broker fee refund on a case-by-case basis</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Payment Disputes</h2>
            <p>If you have a dispute regarding payment or believe you were incorrectly charged:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Contact us at {SITE_CONFIG.email} or {SITE_CONFIG.phone} first</li>
              <li>We will review and respond within 5 business days</li>
              <li>Filing a chargeback without first contacting us may result in suspension of service</li>
              <li>All payment disputes are handled in accordance with our Terms and Conditions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Refund Processing</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Approved refunds are processed within <strong>5–10 business days</strong></li>
              <li>Refunds are issued to the original payment method</li>
              <li>Credit card refunds may take an additional 3–5 business days to appear on your statement</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">10. Contact Us</h2>
            <p>For refund requests or questions about this policy, contact us:</p>
            <div className="bg-gray-50 rounded-xl p-5 mt-3">
              <p className="font-bold text-gray-900">{SITE_CONFIG.name}</p>
              <p className="text-gray-600">Phone: <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="text-blue-600">{SITE_CONFIG.phone}</a></p>
              <p className="text-gray-600">Email: <a href={`mailto:${SITE_CONFIG.email}`} className="text-blue-600">{SITE_CONFIG.email}</a></p>
              <p className="text-gray-600">{SITE_CONFIG.hours.weekdays}</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
