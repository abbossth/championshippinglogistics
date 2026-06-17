import type { Metadata } from "next";
import StatsSection from "@/components/sections/StatsSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import CTABanner from "@/components/sections/CTABanner";
import BlogPreview from "@/components/sections/BlogPreview";
import HeroSection from "@/components/sections/HeroSection";
import ServicesGrid from "@/components/sections/ServicesGrid";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
  title: "Reliable Auto Transport Across the United States",
  description:
    "Champion Shipping Logistics LLC is a licensed auto transport broker offering open and enclosed vehicle transport across all 50 states. Get a free quote today. Fast, safe, and affordable.",
  path: "",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <WhyChooseUs />
      <HowItWorks />
      <ServicesGrid />
      <Testimonials />
      <BlogPreview />
      <CTABanner />
    </>
  );
}
