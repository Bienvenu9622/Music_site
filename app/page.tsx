import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import Card from "@/components/Card";
import ProjectCard from "@/components/ProjectCard";
import CTAButton from "@/components/CTAButton";
import ScrollAnimation from "@/components/ScrollAnimation";
import { getFeaturedProjects } from "@/data/projects";
import { getFeaturedPosts } from "@/data/blogPosts";
import {
  Search,
  Unlock,
  GraduationCap,
  TrendingUp,
  Network,
  Users,
  Briefcase,
  DollarSign,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  const featuredProjects = getFeaturedProjects();
  const featuredPosts = getFeaturedPosts();

  const approachSteps = [
    {
      icon: Search,
      title: "IDENTIFY",
      description:
        "Identifier les entreprises prometteuses avec un potentiel de croissance et un impact social significatif.",
    },
    {
      icon: Unlock,
      title: "UNBLOCK",
      description:
        "Débloquer les obstacles structurels, réglementaires et financiers qui limitent la croissance.",
    },
    {
      icon: GraduationCap,
      title: "EQUIP",
      description:
        "Équiper les entrepreneurs avec les outils, compétences et ressources nécessaires pour réussir.",
    },
    {
      icon: TrendingUp,
      title: "MULTIPLY",
      description:
        "Multiplier l'impact à travers un accompagnement stratégique et un accès au capital adapté.",
    },
    {
      icon: Network,
      title: "CONNECT",
      description:
        "Connecter avec l'écosystème entrepreneurial, les partenaires et les opportunités de marché.",
    },
  ];

  const impactStats = [
    { icon: Briefcase, value: "50+", label: "PME soutenues" },
    { icon: Users, value: "500+", label: "Emplois créés" },
    { icon: DollarSign, value: "$5M+", label: "Montants investis" },
    { icon: TrendingUp, value: "8", label: "Secteurs d'activité" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title="Investir dans le missing middle au Burundi"
        subtitle="Nous finançons et accompagnons les PME et entrepreneurs en croissance pour les aider à passer de l'informel au formel et à accéder au capital."
        primaryCTA={{
          label: "Proposer un projet",
          href: "/contact",
        }}
        secondaryCTA={{
          label: "Devenir partenaire",
          href: "/contact",
        }}
      />

      {/* Notre Approche Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fade-in">
            <SectionTitle
              title="Notre approche"
              subtitle="Une méthodologie éprouvée pour transformer les entreprises prometteuses en acteurs clés de l'économie formelle"
            />
          </ScrollAnimation>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {approachSteps.map((step, index) => (
              <ScrollAnimation
                key={index}
                animation="scale"
                delay={index * 100}
              >
                <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-primary/10 rounded-full animate-float">
                      <step.icon className="text-primary" size={32} />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Impact en chiffres Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fade-in">
            <SectionTitle
              title="Impact en chiffres"
              subtitle="Des résultats concrets qui témoignent de notre engagement"
            />
          </ScrollAnimation>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <ScrollAnimation
                key={index}
                animation="fade-in"
                delay={index * 150}
              >
                <div className="text-center group">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-primary/10 rounded-full group-hover:scale-110 transition-transform duration-300">
                      <stat.icon className="text-primary" size={32} />
                    </div>
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Projets phares Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fade-in">
            <SectionTitle
              title="Projets phares"
              subtitle="Découvrez quelques-uns des projets que nous accompagnons"
            />
          </ScrollAnimation>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredProjects.map((project, index) => (
              <ScrollAnimation
                key={project.id}
                animation="scale"
                delay={index * 100}
              >
                <div className="hover:scale-105 transition-transform duration-300">
                  <ProjectCard project={project} />
                </div>
              </ScrollAnimation>
            ))}
          </div>
          <ScrollAnimation animation="fade-in" delay={300}>
            <div className="text-center">
              <CTAButton href="/projects" variant="outline">
                Voir tous les projets
              </CTAButton>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Communauté & Événements Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Communauté & Événements
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Rejoignez notre communauté d'entrepreneurs, investisseurs et
                partenaires. Jabuka Investments Week est notre événement phare
                qui rassemble l'écosystème entrepreneurial burundais autour de
                l'innovation et du développement.
              </p>
              <p className="text-gray-700 mb-8">
                Participez à nos conférences, ateliers et sessions de networking
                pour découvrir les dernières tendances, partager vos expériences
                et créer des connexions durables.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <CTAButton href="/blog">Découvrir le blog</CTAButton>
                <CTAButton href="/contact" variant="outline">
                  Participer aux événements
                </CTAButton>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Jabuka Investments Week 2024
              </h3>
              <p className="text-gray-600 mb-6">
                La première édition de notre événement phare a réuni plus de 300
                participants, créant des opportunités de networking et
                d'investissement pour l'écosystème entrepreneurial burundais.
              </p>
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                <span className="text-gray-500">Vidéo YouTube (placeholder)</span>
              </div>
              <Link
                href="/blog/jabuka-investments-week-2024"
                className="text-primary hover:text-primary-dark font-semibold"
              >
                Lire l'article complet →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partenaires & Écosystème Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Partenaires & Écosystème"
            subtitle="Nous travaillons avec des partenaires stratégiques pour maximiser notre impact"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-gray-100 rounded-lg p-8 flex items-center justify-center h-32"
              >
                <span className="text-gray-400 text-sm">Logo Partenaire {i}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-8">
            Nous collaborons avec des institutions financières, des organisations
            de développement, des investisseurs et des partenaires stratégiques
            pour créer un écosystème favorable à l'entrepreneuriat au Burundi.
          </p>
        </div>
      </section>
    </div>
  );
}

