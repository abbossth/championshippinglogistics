import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/content/blog/posts";
import { generateMetadata as genMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = genMeta({
  title: "Auto Transport Blog – Tips, Guides & Industry News",
  description: "Expert advice on car shipping, auto transport costs, open vs enclosed transport, how to prepare your car for shipping, and more from Champion Shipping Logistics.",
  path: "/blog",
});

const categories = ["All", "Car Shipping", "Cost Guide", "Tips", "Broker vs Carrier", "Moving"];

export default function BlogPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }])) }} />

      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Auto Transport Blog</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Expert guides, tips, and insights to help you make the most informed decision when shipping your vehicle.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map(cat => (
              <button key={cat} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${cat === "All" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-700"}`}>
                {cat}
              </button>
            ))}
          </div>

          {/* Featured */}
          {blogPosts.filter(p => p.featured).slice(0, 1).map(post => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block mb-10">
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl aspect-[2/1] flex items-center justify-center mb-5 relative overflow-hidden">
                <span className="text-7xl">🚗</span>
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">{post.category}</div>
                <div className="absolute top-4 right-4 bg-white text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Featured</div>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime} min read</span>
                <span>By {post.author}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors mb-3">{post.title}</h2>
              <p className="text-gray-600 max-w-2xl">{post.excerpt}</p>
              <div className="flex items-center gap-1 text-blue-600 font-semibold text-sm mt-4">Read article <ArrowRight className="w-4 h-4" /></div>
            </Link>
          ))}

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.filter(p => !p.featured || blogPosts.findIndex(b => b.featured) !== blogPosts.indexOf(p)).map(post => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <div className="aspect-video rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center mb-4 relative overflow-hidden">
                  <span className="text-4xl">🚗</span>
                  <div className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">{post.category}</div>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime} min</span>
                </div>
                <h3 className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors leading-snug mb-2">{post.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
