import type { Metadata } from "next";
import { generateMetadata as genMeta } from "@/lib/seo";
import { SITE_CONFIG } from "@/constants/site";

export const metadata: Metadata = genMeta({
  title: "Cookie Policy",
  description: `Cookie Policy for ${SITE_CONFIG.name}. Learn how we use cookies and tracking technologies on our website.`,
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">Cookie Policy</h1>
        <p className="text-gray-500 mb-8">Last Updated: January 1, 2024</p>

        <div className="space-y-8 text-gray-700 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. What Are Cookies?</h2>
            <p>Cookies are small text files placed on your device (computer, smartphone, or tablet) when you visit a website. They help websites remember information about your visit, which can make your next visit easier and the site more useful to you.</p>
            <p className="mt-2">Similar technologies include web beacons (also known as pixel tags or tracking pixels), local storage, and session storage — we refer to all of these collectively as &quot;cookies&quot; in this policy.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Types of Cookies We Use</h2>

            <div className="space-y-5">
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">Essential Cookies</h3>
                <p className="text-sm">These cookies are necessary for the website to function. They enable core functionality such as page navigation, form submissions, and security. You cannot disable these cookies through our website settings, as the site would not function without them.</p>
                <div className="mt-3 text-xs text-gray-500">Examples: Session cookies, CSRF protection tokens, form state cookies</div>
              </div>

              <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                <h3 className="font-bold text-gray-900 mb-2">Analytics Cookies</h3>
                <p className="text-sm">These cookies collect information about how visitors use our website — which pages are visited most often, how users navigate between pages, and whether users get error messages. This data helps us improve how our website works. The information is aggregated and anonymized.</p>
                <div className="mt-3 text-xs text-gray-500">Provider: Google Analytics (<code>_ga</code>, <code>_ga_*</code>, <code>_gid</code> cookies). Google Privacy Policy: https://policies.google.com/privacy</div>
              </div>

              <div className="bg-orange-50 rounded-xl p-5 border border-orange-100">
                <h3 className="font-bold text-gray-900 mb-2">Marketing & Targeting Cookies</h3>
                <p className="text-sm">These cookies are used to deliver relevant advertisements and track the effectiveness of our marketing campaigns. They record your visit to our website, the pages you have visited, and the links you have followed. We may share this information with third-party advertising networks.</p>
                <div className="mt-3 text-xs text-gray-500">Providers: Meta Pixel (Facebook), Google Ads. These platforms have their own privacy policies.</div>
              </div>

              <div className="bg-green-50 rounded-xl p-5 border border-green-100">
                <h3 className="font-bold text-gray-900 mb-2">Functional Cookies</h3>
                <p className="text-sm">These cookies allow the website to remember your preferences (such as your preferred language or region) and provide enhanced features. They may be set by us or by third-party providers whose services we use on our pages.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Specific Cookies We Use</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">Cookie Name</th>
                    <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">Provider</th>
                    <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">Purpose</th>
                    <th className="text-left p-3 font-semibold text-gray-900 border border-gray-200">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "_ga", provider: "Google Analytics", purpose: "Distinguishes users", duration: "2 years" },
                    { name: "_ga_*", provider: "Google Analytics", purpose: "Maintains session state", duration: "2 years" },
                    { name: "_gid", provider: "Google Analytics", purpose: "Distinguishes users", duration: "24 hours" },
                    { name: "_fbp", provider: "Meta (Facebook)", purpose: "Tracks ad conversions", duration: "3 months" },
                    { name: "fr", provider: "Meta (Facebook)", purpose: "Delivers targeted ads", duration: "3 months" },
                    { name: "_gcl_au", provider: "Google Ads", purpose: "Tracks conversions", duration: "3 months" },
                  ].map((cookie, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="p-3 border border-gray-200 font-mono text-xs">{cookie.name}</td>
                      <td className="p-3 border border-gray-200">{cookie.provider}</td>
                      <td className="p-3 border border-gray-200">{cookie.purpose}</td>
                      <td className="p-3 border border-gray-200">{cookie.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. How to Control Cookies</h2>
            <p>You have several options to control or limit how we and our partners use cookies:</p>

            <h3 className="font-semibold text-gray-800 mt-4 mb-2">Browser Settings</h3>
            <p>Most web browsers allow you to manage cookies through their settings. You can typically find these options in the &quot;Settings,&quot; &quot;Preferences,&quot; or &quot;Privacy&quot; section of your browser. Options usually include:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Blocking all cookies</li>
              <li>Blocking third-party cookies only</li>
              <li>Deleting cookies when you close your browser</li>
              <li>Receiving a notification before a cookie is placed</li>
            </ul>

            <h3 className="font-semibold text-gray-800 mt-4 mb-2">Opt-Out Links</h3>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Google Analytics</strong>: <a href="https://tools.google.com/dlpage/gaoptout" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Add-on</a></li>
              <li><strong>Google Ads</strong>: <a href="https://adssettings.google.com" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Google Ads Settings</a></li>
              <li><strong>Meta/Facebook</strong>: <a href="https://www.facebook.com/settings/?tab=ads" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Facebook Ad Preferences</a></li>
              <li><strong>All platforms</strong>: <a href="https://optout.aboutads.info" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Digital Advertising Alliance Opt-Out</a></li>
            </ul>

            <p className="mt-3 text-sm text-gray-500">Note: Blocking cookies may affect the functionality of our website and other websites you visit.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Changes to This Cookie Policy</h2>
            <p>We may update this Cookie Policy from time to time to reflect changes in technology, regulations, or our practices. We will post the updated policy on this page with a revised &quot;Last Updated&quot; date.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Contact Us</h2>
            <div className="bg-gray-50 rounded-xl p-5">
              <p className="font-bold text-gray-900">{SITE_CONFIG.name}</p>
              <p className="text-gray-600">Email: <a href={`mailto:${SITE_CONFIG.email}`} className="text-blue-600">{SITE_CONFIG.email}</a></p>
              <p className="text-gray-600">Phone: <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="text-blue-600">{SITE_CONFIG.phone}</a></p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
