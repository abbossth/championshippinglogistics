import type { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = genMeta({
  title: "Terms and Conditions",
  description: `Terms and Conditions for ${SITE_CONFIG.name}. Read our complete terms of service for auto transport brokerage services.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">Terms and Conditions</h1>
        <p className="text-gray-500 mb-8">Last Updated: January 1, 2024</p>

        <div className="space-y-8 text-gray-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Agreement to Terms</h2>
            <p>By accessing or using the website of {SITE_CONFIG.name} (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) or by requesting our auto transport brokerage services, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our website or services.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Broker Status – Important Disclosure</h2>
            <p className="font-semibold text-blue-800 bg-blue-50 p-4 rounded-xl border border-blue-200">{SITE_CONFIG.name} is an auto transport <strong>BROKER</strong>, not a carrier. We are FMCSA-licensed and act as an intermediary between customers and licensed motor carriers. We do not own or operate transport vehicles. The actual transportation of your vehicle is performed by independent, FMCSA-registered carriers.</p>
            <p className="mt-3">As a broker, we are responsible for arranging transportation and ensuring the carriers we work with meet our vetting standards. We are not liable for the acts or omissions of carriers.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Quotes and Pricing</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Quotes provided by Champion Shipping Logistics are estimates based on current market conditions and information you provide.</li>
              <li>Final pricing may vary if vehicle information is inaccurate (e.g., undisclosed modifications, incorrect dimensions, non-running condition not disclosed).</li>
              <li>Prices are subject to change based on fuel costs, carrier availability, and route conditions.</li>
              <li>A quote is not a binding contract until a Transport Order Agreement is executed.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Booking and Payment</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>A deposit may be required at time of booking to secure your transportation order.</li>
              <li>The remaining balance is typically paid to the carrier at the time of delivery (cash, cashier&apos;s check, or other agreed method).</li>
              <li>Payment terms will be clearly outlined in your Transport Order Agreement.</li>
              <li>Broker fees are included in the total quoted price and are non-refundable once a carrier has been assigned and accepted your order.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Carrier Responsibility</h2>
            <p>The carrier assigned to transport your vehicle is solely responsible for:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>The safe loading, transport, and unloading of your vehicle</li>
              <li>Maintaining adequate cargo insurance for the duration of transport</li>
              <li>Completing the Bill of Lading accurately at pickup and delivery</li>
              <li>Compliance with all applicable federal and state transportation regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Broker Responsibility</h2>
            <p>{SITE_CONFIG.name} is responsible for:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Vetting and selecting carriers with appropriate authority and insurance</li>
              <li>Coordinating pickup and delivery logistics</li>
              <li>Communicating with you throughout the shipping process</li>
              <li>Assisting in the resolution of disputes with carriers</li>
            </ul>
            <p className="mt-3">We are NOT responsible for: weather delays, mechanical breakdowns, acts of God, traffic accidents, damage caused during transport (which is the carrier&apos;s insurance responsibility), or any consequential damages.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Liability Limitations</h2>
            <p>As a broker, our liability is limited to the broker fee paid. We are not liable for:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Vehicle damage during transport (carrier liability)</li>
              <li>Delays caused by carrier operations, weather, or circumstances beyond our control</li>
              <li>Loss of use of your vehicle during transport</li>
              <li>Consequential, indirect, or punitive damages</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Cancellation Policy</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Before carrier assignment</strong>: Full refund of any deposit paid.</li>
              <li><strong>After carrier assignment but before pickup</strong>: The broker fee portion may be non-refundable. Carrier cancellation fees may apply.</li>
              <li><strong>After pickup</strong>: No cancellation is possible once the vehicle is in transit.</li>
              <li>Cancellations must be submitted in writing via email to {SITE_CONFIG.email}.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Damage Claims</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Inspect your vehicle carefully at delivery before signing the Bill of Lading.</li>
              <li>If damage exists, note it specifically on the Bill of Lading before signing.</li>
              <li>Do not sign a clean Bill of Lading if you observe damage.</li>
              <li>File damage claims directly with the carrier&apos;s insurance company.</li>
              <li>We will assist you in the claims process as your advocate.</li>
              <li>Claims must be filed within the timeframe specified in the carrier&apos;s contract.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">10. Transit Times and Delays</h2>
            <p>All transit times provided are estimates. We do not guarantee specific delivery dates. Delays may occur due to weather, traffic, mechanical issues, or other unforeseen circumstances. We are not liable for delays or any costs associated with them.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">11. Force Majeure</h2>
            <p>Neither party shall be liable for failure or delay in performance due to causes beyond their reasonable control, including natural disasters, government actions, pandemics, severe weather, labor disputes, or other acts of God.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">12. Communications and SMS</h2>
            <p>By providing your phone number and consenting during the quote process, you agree to receive SMS and email communications regarding your transport request. See our <a href="/sms-terms" className="text-blue-600 hover:underline">SMS Terms</a> for full details. You may opt out at any time by replying STOP.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">13. Dispute Resolution</h2>
            <p>Any disputes arising from these Terms shall first be addressed through good-faith negotiation. If unresolved, disputes shall be submitted to binding arbitration under the rules of the American Arbitration Association. You waive any right to a jury trial for disputes covered by this agreement.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">14. Governing Law</h2>
            <p>These Terms and Conditions shall be governed by the laws of the State of Washington, without regard to conflict of law provisions. Venue for any legal proceedings shall be in {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state}.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">15. Changes to Terms</h2>
            <p>We reserve the right to modify these Terms at any time. Updated terms will be posted on this page. Continued use of our services after changes constitutes acceptance of the new terms.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">16. Contact Us</h2>
            <div className="bg-gray-50 rounded-xl p-5">
              <p className="font-bold text-gray-900">{SITE_CONFIG.name}</p>
              <p className="text-gray-600">{SITE_CONFIG.address.full}</p>
              <p className="text-gray-600">Email: <a href={`mailto:${SITE_CONFIG.email}`} className="text-blue-600">{SITE_CONFIG.email}</a></p>
              <p className="text-gray-600">Phone: <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="text-blue-600">{SITE_CONFIG.phone}</a></p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
