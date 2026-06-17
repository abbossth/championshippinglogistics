import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/constants/site";

export default function CTABanner() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-5 leading-tight">
            Ready to Ship Your Vehicle?
          </h2>
          <p className="text-blue-200 text-lg mb-8 leading-relaxed">
            Get a free quote in minutes. No commitment required. Our team is standing by to help you ship your vehicle safely across the country.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-blue-50 font-bold text-base px-8 h-13 shadow-xl w-full sm:w-auto">
              <Link href="/get-quote">
                Get Free Quote <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10 font-bold text-base px-8 h-13 w-full sm:w-auto">
              <a href={`tel:${SITE_CONFIG.phoneRaw}`}>
                <Phone className="mr-2 w-5 h-5" />
                {SITE_CONFIG.phone}
              </a>
            </Button>
          </div>
          <p className="text-blue-300 text-sm mt-6">
            ✓ Free quotes &nbsp;·&nbsp; ✓ No hidden fees &nbsp;·&nbsp; ✓ All 50 states &nbsp;·&nbsp; ✓ Licensed & insured
          </p>
        </div>
      </div>
    </section>
  );
}
