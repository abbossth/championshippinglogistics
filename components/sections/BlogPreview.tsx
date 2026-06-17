import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/content/blog/posts";
import { BLOG_IMAGES, IMAGES } from "@/constants/images";

export default function BlogPreview() {
  const featured = blogPosts.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Latest from Our Blog
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Auto Transport Resources & Tips
            </h2>
          </div>
          <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 transition-colors text-sm">
            View all articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {featured.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <div className="aspect-video rounded-2xl mb-4 overflow-hidden relative bg-blue-100">
                <Image
                  src={BLOG_IMAGES[post.slug] ?? IMAGES.blog.default}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">{post.category}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-400 mb-2.5">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime} min read</span>
              </div>
              <h3 className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors leading-snug mb-2">{post.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
