import { notFound } from "next/navigation";
import { getProjectById } from "@/data/projects";
import { MapPin, TrendingUp, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Card from "@/components/Card";
import ScrollAnimation from "@/components/ScrollAnimation";

interface ProjectDetailPageProps {
  params: {
    id: string;
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = getProjectById(params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation animation="fade-in">
          <Link
            href="/projects"
            className="inline-flex items-center text-primary hover:text-primary-dark mb-8 transition-transform hover:translate-x-[-4px]"
          >
            <ArrowLeft size={20} className="mr-2" />
            Retour aux projets
          </Link>
        </ScrollAnimation>

        <ScrollAnimation animation="scale" delay={200}>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-primary-light text-white p-8">
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-white/20 text-white text-sm font-semibold rounded-full">
                {project.sector}
              </span>
            </div>
            <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
            <div className="flex items-center">
              <MapPin size={20} className="mr-2" />
              <span>{project.location}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="prose max-w-none mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                À propos du projet
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {project.fullDescription || project.description}
              </p>
            </div>

            {/* Impact Section */}
            {project.impact && project.impact.length > 0 && (
              <ScrollAnimation animation="fade-in" delay={400}>
                <Card className="bg-gray-50 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-6">
                  <TrendingUp size={24} className="text-secondary mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">Impact</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {project.impact.map((impact, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2">
                        {impact.value}
                      </div>
                      <div className="text-gray-600">{impact.metric}</div>
                    </div>
                  ))}
                </div>
              </Card>
              </ScrollAnimation>
            )}
          </div>
        </div>
        </ScrollAnimation>
      </div>
    </div>
  );
}

