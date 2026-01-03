import { notFound } from "next/navigation";
import { getPostById } from "@/data/blogPosts";
import { Calendar, User, ArrowLeft } from "lucide-react";
import Link from "next/link";
import ScrollAnimation from "@/components/ScrollAnimation";

interface BlogPostPageProps {
  params: {
    id: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getPostById(params.id);

  if (!post) {
    notFound();
  }

  const date = new Date(post.date);
  const formattedDate = date.toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation animation="fade-in">
          <Link
            href="/blog"
            className="inline-flex items-center text-primary hover:text-primary-dark mb-8 transition-transform hover:translate-x-[-4px]"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour au blog
          </Link>
        </ScrollAnimation>

        <ScrollAnimation animation="scale" delay={200}>
          <article className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-primary-light text-white p-8">
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-white/20 text-white text-sm font-semibold rounded-full">
                {post.category}
              </span>
            </div>
            <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-gray-100">
              <div className="flex items-center">
                <Calendar size={18} className="mr-2" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center">
                <User size={18} className="mr-2" />
                <span>{post.author}</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div
              className="prose max-w-none prose-lg prose-headings:text-gray-900 prose-p:text-gray-700 prose-ul:text-gray-700 prose-li:text-gray-700"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </article>
        </ScrollAnimation>
      </div>
    </div>
  );
}

