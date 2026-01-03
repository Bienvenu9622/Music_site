import SectionTitle from "@/components/SectionTitle";
import Card from "@/components/Card";
import ScrollAnimation from "@/components/ScrollAnimation";
import { blogPosts } from "@/data/blogPosts";
import Link from "next/link";
import { Calendar, User } from "lucide-react";

export default function BlogPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation animation="fade-in">
          <SectionTitle
            title="Blog & Actualités"
            subtitle="Découvrez nos dernières actualités, analyses et success stories"
          />
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => {
            const date = new Date(post.date);
            const formattedDate = date.toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            });

            return (
              <ScrollAnimation
                key={post.id}
                animation="scale"
                delay={index * 100}
              >
                <div className="hover:scale-105 transition-transform duration-300">
                  <Card href={`/blog/${post.id}`} className="hover:shadow-xl transition-all duration-300">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center text-sm text-gray-500 space-x-4">
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-1" />
                    <span>{formattedDate}</span>
                  </div>
                  <div className="flex items-center">
                    <User size={16} className="mr-1" />
                    <span>{post.author}</span>
                  </div>
                </div>
                <Link
                  href={`/blog/${post.id}`}
                  className="text-primary hover:text-primary-dark font-semibold mt-4 inline-block"
                >
                  Lire la suite →
                </Link>
                  </Card>
                </div>
              </ScrollAnimation>
            );
          })}
        </div>
      </div>
    </div>
  );
}

