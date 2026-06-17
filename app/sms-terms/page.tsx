import type { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = genMeta({
  title: "SMS Terms and Conditions",
  description: `SMS Terms and Conditions for ${SITE_CONFIG.name}. Learn about our SMS messaging program, how to opt out, and your rights.`,
  path: "/sms-terms",
});

export default function SMSTermsPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">SMS Terms and Conditions</h1>
        <p className="text-gray-500 mb-8">Last Updated: January 1, 2024</p>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8">
          <p className="font-semibold text-blue-900">These SMS Terms apply to text message communications from {SITE_CONFIG.name} to customers who have provided consent to receive SMS messages.</p>
        </div>

        <div className="space-y-8 text-gray-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Program Description</h2>
            <p>{SITE_CONFIG.name} operates an SMS messaging program to send customers information related to their auto transport requests, quote confirmations, shipment status updates, and occasional promotional communications.</p>
            <p className="mt-2"><strong>Company Name:</strong> {SITE_CONFIG.name}</p>
            <p><strong>Company Phone:</strong> {SITE_CONFIG.phone}</p>
            <p><strong>Company Email:</strong> {SITE_CONFIG.email}</p>
            <p><strong>Company Address:</strong> {SITE_CONFIG.address.full}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. SMS Consent</h2>
            <p>By providing your mobile phone number and checking the SMS consent checkbox on our quote form or contact form, you expressly consent to receive text messages from {SITE_CONFIG.name} at the number provided.</p>
            <p className="mt-2">Consent is not a condition of purchase. You may use our services without consenting to SMS communications, though you may miss important shipment updates.</p>
            <p className="mt-2 font-semibold">No mobile information will be shared with third parties/affiliates for marketing/promotional purposes.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Types of Messages</h2>
            <p>Once you opt in, you may receive the following types of SMS messages:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Quote request confirmations and follow-ups</li>
              <li>Carrier assignment notifications</li>
              <li>Pickup and delivery scheduling information</li>
              <li>Shipment status updates (pickup confirmed, in transit, delivered)</li>
              <li>Customer service communications regarding your order</li>
              <li>Promotional offers and discounts (only if you specifically consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Message Frequency</h2>
            <p>Message frequency varies depending on your active shipments and interactions. You may receive up to <strong>5–10 messages per shipment</strong> at key milestones. If you have signed up for marketing communications, you may receive up to <strong>4 messages per month</strong>.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. How to Opt Out (STOP)</h2>
            <p>You may opt out of SMS communications at any time by:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Replying <strong>STOP</strong> to any text message you receive from us</li>
              <li>Emailing us at <a href={`mailto:${SITE_CONFIG.email}`} className="text-blue-600 hover:underline">{SITE_CONFIG.email}</a> with &quot;STOP SMS&quot; in the subject line</li>
              <li>Calling us at {SITE_CONFIG.phone} and requesting removal</li>
            </ul>
            <p className="mt-2">After opting out, you will receive one final confirmation message and then no further SMS messages. Note: Opting out of SMS does not affect your ability to use our services or receive email communications.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. How to Get Help (HELP)</h2>
            <p>Reply <strong>HELP</strong> to any SMS message to receive information about our messaging program, including how to opt out. You may also contact us at:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Email: <a href={`mailto:${SITE_CONFIG.email}`} className="text-blue-600 hover:underline">{SITE_CONFIG.email}</a></li>
              <li>Phone: {SITE_CONFIG.phone}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Message and Data Rates</h2>
            <p>Message and data rates may apply. Standard carrier rates for text messages and data apply based on your mobile carrier plan. {SITE_CONFIG.name} does not charge any additional fees for SMS communications.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Privacy and Data Protection</h2>
            <p>Your mobile phone number and SMS opt-in information are kept private and secure. We do not sell, share, or transfer your mobile number to third parties for their marketing purposes.</p>
            <p className="mt-2">We collect and process SMS-related data in accordance with our <a href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</a>. This includes your phone number, opt-in timestamp, and message history.</p>
            <p className="mt-2 font-semibold">All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Supported Carriers</h2>
            <p>Our SMS program is supported by major US wireless carriers including AT&T, Verizon, T-Mobile, Sprint, US Cellular, and others. We are not liable for delayed or undelivered messages due to carrier issues or network outages.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">10. No Third-Party Sharing of Opt-In Information</h2>
            <p>We do not share your mobile phone number, opt-in consent, or any SMS-related personal information with third parties for marketing or advertising purposes. Your consent to receive SMS messages from us applies only to {SITE_CONFIG.name} and does not transfer to any other entity.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">11. Changes to SMS Terms</h2>
            <p>We may update these SMS Terms at any time. Continued opt-in after notification of changes constitutes acceptance. We will notify you of material changes via SMS or email.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">12. Contact Us</h2>
            <div className="bg-gray-50 rounded-xl p-5">
              <p className="font-bold text-gray-900">{SITE_CONFIG.name}</p>
              <p className="text-gray-600">{SITE_CONFIG.address.full}</p>
              <p className="text-gray-600">Phone: <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="text-blue-600">{SITE_CONFIG.phone}</a></p>
              <p className="text-gray-600">Email: <a href={`mailto:${SITE_CONFIG.email}`} className="text-blue-600">{SITE_CONFIG.email}</a></p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
