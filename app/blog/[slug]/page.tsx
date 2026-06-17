import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, ArrowRight, User } from "lucide-react";
import { blogPosts } from "@/content/blog/posts";
import { SITE_CONFIG } from "@/constants/site";
import { blogPostSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import CTABanner from "@/components/sections/CTABanner";

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return blogPosts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | ${SITE_CONFIG.shortName}`,
    description: post.excerpt,
    alternates: { canonical: `${SITE_CONFIG.url}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
    },
  };
}

// Inline blog content for SEO
const blogContent: Record<string, { body: string; faqs: { q: string; a: string }[] }> = {
  "how-much-does-it-cost-to-ship-a-car": {
    body: `
Shipping a car across the country is a significant decision — and understanding the cost is the first step to planning your move. The average cost to ship a car ranges from **$500 to $1,500**, depending on several key factors.

## Key Factors That Affect Auto Transport Pricing

**1. Distance**
The longer the route, the more you'll pay — but the cost per mile actually decreases over longer distances. Shipping from LA to New York (2,800 miles) typically costs less per mile than shipping from LA to Phoenix (370 miles).

**2. Vehicle Size and Weight**
Larger, heavier vehicles (SUVs, trucks, vans) cost more to ship than compact cars. Weight affects fuel consumption and the number of vehicles a carrier can load at once.

**3. Transport Type**
- **Open transport**: $500–$1,200 for most routes. Most affordable.
- **Enclosed transport**: $900–$2,000. 30–50% more expensive than open.

**4. Seasonality**
Summer months and snowbird migration seasons (October–November southbound; March–April northbound) see higher demand and prices.

**5. Route Popularity**
Popular routes like FL–NY, CA–TX, or CA–NY have more carriers and more competitive pricing. Remote or rural routes may cost more.

**6. Fuel Prices**
Rising diesel prices directly impact transport costs. Carriers typically adjust rates with fuel surcharges.

## Average Auto Transport Costs by Distance

| Distance | Open Transport | Enclosed Transport |
|----------|---------------|-------------------|
| Under 500 miles | $300–$600 | $500–$900 |
| 500–1,000 miles | $600–$900 | $900–$1,300 |
| 1,000–2,000 miles | $900–$1,200 | $1,300–$1,700 |
| 2,000+ miles | $1,000–$1,500 | $1,500–$2,000+ |

## How to Get the Best Price

1. **Book in advance** — 1–2 weeks notice typically gets better rates
2. **Be flexible on pickup dates** — a 3–5 day window helps carriers plan routes
3. **Choose open transport** when your vehicle doesn't require enclosed
4. **Get multiple quotes** — use a licensed broker to shop across carriers
5. **Avoid peak season** when possible for lower rates

## Is the Cheapest Quote Always Best?

Not always. The lowest bid might come from an unlicensed carrier or one with poor safety ratings. Always verify a carrier's DOT number, insurance, and safety record before booking.

Working with a licensed broker like Champion Shipping Logistics ensures every carrier in our network is fully vetted, insured, and compliant.
    `,
    faqs: [
      { q: "What is the average cost to ship a car across the country?", a: "Cross-country auto transport (2,500–3,000 miles) typically costs $1,000–$1,500 for open transport and $1,400–$2,000 for enclosed transport." },
      { q: "Does the type of vehicle affect the shipping cost?", a: "Yes. Larger vehicles like SUVs, trucks, and vans cost more than compact cars because they take up more space on the carrier and weigh more." },
      { q: "Are there any hidden fees I should know about?", a: "With Champion Shipping, the price we quote is the price you pay. We are transparent about all costs upfront with no hidden broker fees or fuel surcharges added after booking." },
    ],
  },
  "broker-vs-carrier-auto-transport": {
    body: `
When booking auto transport, you'll encounter two types of companies: **brokers** and **carriers**. Understanding the difference can save you money, stress, and ensure your vehicle arrives safely.

## What Is an Auto Transport Carrier?

A carrier is a trucking company that physically owns and operates the trucks. They have drivers, trailers, and move vehicles directly. Carriers hold DOT (Department of Transportation) authority and cargo insurance.

## What Is an Auto Transport Broker?

A broker like Champion Shipping Logistics is a licensed intermediary registered with the FMCSA. We don't own trucks — we coordinate shipments by matching customers with vetted carriers from our network.

## Key Differences

| | Broker | Carrier |
|--|--------|---------|
| Owns trucks | No | Yes |
| Coverage area | All 50 states | Limited routes |
| Pricing | Competitive (shops multiple carriers) | Fixed (one company) |
| Vetting | Screens multiple carriers | Self-regulated |
| Dispute resolution | Advocates for you | Self-interested |

## Why Most Customers Choose a Broker

**Access to more carriers** means better pricing, faster availability, and more route options. Instead of being limited to one company's schedule, a broker shops your shipment across hundreds of carriers.

**Vetting and accountability**: A reputable broker like Champion Shipping verifies every carrier's insurance, DOT authority, and safety record — so you don't have to.

**Customer advocacy**: If something goes wrong, your broker is in your corner — helping navigate the claims process and resolving disputes.

## When Might You Book Directly with a Carrier?

If you live in a high-demand corridor (like LA to Phoenix or Miami to Orlando) and already know a reputable carrier that serves your exact route, booking direct can work. But for most customers, a broker offers better value.

## Bottom Line

For most people shipping a vehicle — especially for the first time or on a less common route — working with a licensed broker is the smart choice. You get competitive pricing, peace of mind, and professional advocacy.
    `,
    faqs: [
      { q: "Is it cheaper to use a broker or book directly with a carrier?", a: "Brokers often get you a lower overall price because they shop your shipment across hundreds of carriers. Direct carriers only offer their own rates with no competitive comparison." },
      { q: "Is a broker legally allowed to arrange vehicle transport?", a: "Yes. Auto transport brokers are licensed and regulated by the FMCSA. They must register, post a bond, and comply with federal regulations." },
    ],
  },
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) notFound();

  const content = blogContent[slug];
  const related = blogPosts.filter(p => p.slug !== slug && p.category === post.category).slice(0, 3);

  const schemaData = blogPostSchema({
    title: post.title,
    description: post.excerpt,
    image: `${SITE_CONFIG.url}${post.featuredImage}`,
    author: post.author,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    url: `/blog/${post.slug}`,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: post.title, url: `/blog/${post.slug}` }])) }} />
      {content?.faqs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(content.faqs.map(f => ({ question: f.q, answer: f.a })))) }} />}

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-blue-200 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />Back to Blog
          </Link>
          <div className="flex items-center gap-3 text-sm text-blue-200 mb-4">
            <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">{post.category}</span>
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime} min read</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">{post.title}</h1>
          <p className="text-blue-100 text-lg">{post.excerpt}</p>
          <div className="flex items-center gap-2 mt-5 text-sm text-blue-200">
            <User className="w-4 h-4" />{post.author}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {/* Article */}
            <article className="lg:col-span-2">
              {content?.body ? (
                <div className="prose prose-gray max-w-none prose-headings:font-bold prose-headings:text-gray-900 prose-a:text-blue-600 prose-strong:text-gray-900">
                  {content.body.split('\n').map((line, i) => {
                    if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold text-gray-900 mt-8 mb-4">{line.replace('## ', '')}</h2>;
                    if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-bold text-gray-900">{line.replace(/\*\*/g, '')}</p>;
                    if (line.startsWith('- ')) return <li key={i} className="text-gray-700 ml-4">{line.replace('- ', '')}</li>;
                    if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ') || line.startsWith('4. ') || line.startsWith('5. ')) return <li key={i} className="text-gray-700 ml-4">{line.replace(/^\d\. /, '')}</li>;
                    if (line.startsWith('| ') || line === '') return null;
                    return <p key={i} className="text-gray-700 leading-relaxed mb-3">{line.replace(/\*\*(.*?)\*\*/g, '$1')}</p>;
                  })}
                </div>
              ) : (
                <p className="text-gray-600 text-lg leading-relaxed">{post.excerpt}</p>
              )}

              {/* FAQs */}
              {content?.faqs && (
                <div className="mt-10 bg-blue-50 rounded-2xl p-7">
                  <h2 className="text-xl font-bold text-gray-900 mb-5">Frequently Asked Questions</h2>
                  <div className="space-y-5">
                    {content.faqs.map((faq, i) => (
                      <div key={i}>
                        <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="mt-10 bg-blue-600 rounded-2xl p-7 text-white text-center">
                <h3 className="text-xl font-bold mb-2">Ready to Ship Your Vehicle?</h3>
                <p className="text-blue-100 mb-5">Get a free, no-obligation quote from Champion Shipping Logistics today.</p>
                <Link href="/get-quote" className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors">
                  Get Free Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  {[
                    { label: "Get a Free Quote", href: "/get-quote" },
                    { label: "Our Services", href: "/services" },
                    { label: "How It Works", href: "/how-it-works" },
                    { label: "FAQs", href: "/faqs" },
                    { label: "Contact Us", href: "/contact" },
                  ].map(link => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-1">
                        <ArrowRight className="w-3 h-3" />{link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              {related.length > 0 && (
                <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-4">Related Articles</h3>
                  <div className="space-y-4">
                    {related.map(p => (
                      <Link key={p.slug} href={`/blog/${p.slug}`} className="block group">
                        <div className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 transition-colors leading-snug">{p.title}</div>
                        <div className="text-xs text-gray-400 mt-1">{p.readTime} min read · {p.category}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
