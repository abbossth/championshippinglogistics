import type { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = genMeta({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}. Learn how we collect, use, and protect your personal information.`,
  path: "/privacy-policy",
  noIndex: false,
});

export default function PrivacyPolicyPage() {
  const lastUpdated = "January 1, 2024";
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-gray-500 mb-8">Last Updated: {lastUpdated}</p>

        <div className="prose prose-gray max-w-none space-y-8 text-gray-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Introduction</h2>
            <p>{SITE_CONFIG.name} (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at {SITE_CONFIG.url} and use our auto transport brokerage services.</p>
            <p className="mt-2">By using our website or services, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Information We Collect</h2>
            <h3 className="font-semibold text-gray-800 mb-2">2.1 Personal Information You Provide</h3>
            <p>We collect information that you voluntarily provide when you:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Submit a quote request (name, email, phone number, address/ZIP codes, vehicle information)</li>
              <li>Contact us via our contact form, phone, or email</li>
              <li>Subscribe to our communications</li>
              <li>Provide consent to receive SMS messages</li>
            </ul>
            <h3 className="font-semibold text-gray-800 mb-2 mt-4">2.2 Automatically Collected Information</h3>
            <p>When you visit our website, we automatically collect:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>IP address and general location data</li>
              <li>Browser type and version</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website URLs</li>
              <li>Device type and operating system</li>
              <li>Cookie identifiers and similar tracking technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Provide, operate, and improve our auto transport brokerage services</li>
              <li>Process and respond to your quote requests</li>
              <li>Communicate with you via phone, email, and SMS (with your consent)</li>
              <li>Match you with appropriate auto transport carriers</li>
              <li>Send service updates, confirmations, and transactional messages</li>
              <li>Send marketing communications (with your consent, and you can opt out at any time)</li>
              <li>Analyze website usage to improve user experience</li>
              <li>Comply with legal obligations</li>
              <li>Prevent fraud and ensure security</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. SMS Communications</h2>
            <p>When you provide your phone number and consent to SMS communications, we may send you:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Quote confirmations and updates</li>
              <li>Shipment status notifications</li>
              <li>Promotional offers (with your explicit consent)</li>
            </ul>
            <p className="mt-2">You can opt out of SMS communications at any time by replying <strong>STOP</strong> to any message. For help, reply <strong>HELP</strong>. Message and data rates may apply. Message frequency varies. See our <a href="/sms-terms" className="text-blue-600 hover:underline">SMS Terms</a> for complete details.</p>
            <p className="mt-2 font-semibold">We do not share your phone number or SMS consent data with third parties for their marketing purposes.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Cookies and Tracking Technologies</h2>
            <p>We use cookies and similar tracking technologies to enhance your experience on our website. These include:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Essential cookies</strong>: Required for the website to function properly</li>
              <li><strong>Analytics cookies</strong>: Help us understand how visitors use our site (Google Analytics)</li>
              <li><strong>Marketing cookies</strong>: Used for targeted advertising (Meta Pixel, Google Ads)</li>
            </ul>
            <p className="mt-2">You can control cookies through your browser settings. See our <a href="/cookie-policy" className="text-blue-600 hover:underline">Cookie Policy</a> for detailed information.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Analytics and Marketing Tools</h2>
            <h3 className="font-semibold text-gray-800 mb-2">Google Analytics</h3>
            <p>We use Google Analytics to analyze website traffic and user behavior. Google Analytics collects information about how you use our website, which we use to improve our services. You can opt out using the <a href="https://tools.google.com/dlpage/gaoptout" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a>.</p>
            <h3 className="font-semibold text-gray-800 mb-2 mt-3">Meta Pixel</h3>
            <p>We use the Meta (Facebook) Pixel to measure the effectiveness of our advertising, understand actions taken on our website, and deliver targeted ads. You can manage your Facebook ad preferences in your Facebook settings.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">7. How We Share Your Information</h2>
            <p>We may share your information with:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Auto transport carriers</strong>: To fulfill your shipping request (name, contact info, vehicle details, pickup/delivery locations)</li>
              <li><strong>Service providers</strong>: Third-party companies that help us operate our business (email service providers, CRM systems, etc.) under strict confidentiality agreements</li>
              <li><strong>Analytics providers</strong>: Google Analytics and similar services receive anonymized usage data</li>
              <li><strong>Legal authorities</strong>: When required by law, court order, or government regulation</li>
            </ul>
            <p className="mt-2 font-semibold">We do not sell your personal information to third parties. We do not share your information with third parties for their own marketing purposes without your explicit consent.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Data Security</h2>
            <p>We implement industry-standard security measures to protect your personal information, including SSL/TLS encryption, secure servers, and access controls. However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security of your information.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Data Retention</h2>
            <p>We retain your personal information for as long as necessary to provide our services and comply with legal obligations. Typically, we retain customer records for 3–7 years. You may request deletion of your data at any time, subject to legal requirements.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">10. Your Rights (GDPR & CCPA)</h2>
            <p>Depending on your location, you may have the following rights regarding your personal data:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Access</strong>: Request a copy of the personal information we hold about you</li>
              <li><strong>Correction</strong>: Request correction of inaccurate information</li>
              <li><strong>Deletion</strong>: Request deletion of your personal information (&quot;right to be forgotten&quot;)</li>
              <li><strong>Portability</strong>: Request transfer of your data to another service</li>
              <li><strong>Opt-out</strong>: Opt out of marketing communications and SMS at any time</li>
              <li><strong>Non-discrimination</strong>: We will not discriminate against you for exercising your privacy rights</li>
            </ul>
            <p className="mt-2">California residents have additional rights under the California Consumer Privacy Act (CCPA). To exercise any of these rights, contact us at <a href={`mailto:${SITE_CONFIG.email}`} className="text-blue-600 hover:underline">{SITE_CONFIG.email}</a>.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">11. Children&apos;s Privacy</h2>
            <p>Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected information from a child, we will promptly delete it.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">12. Changes to This Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of material changes by posting the new policy on this page with an updated &quot;Last Updated&quot; date. We encourage you to review this policy periodically.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">13. Contact Us</h2>
            <p>If you have questions about this Privacy Policy or our privacy practices, please contact us:</p>
            <div className="bg-gray-50 rounded-xl p-5 mt-3 not-prose">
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
