import SectionTitle from "@/components/SectionTitle";
import Card from "@/components/Card";
import ScrollAnimation from "@/components/ScrollAnimation";
import { teamMembers } from "@/data/team";
import { Target, Eye, MapPin, Users } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            À propos de Jabuka Investments
          </h1>
          <p className="text-xl text-gray-100 max-w-3xl animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
            Nous sommes une société d'investissement dédiée au développement du
            "missing middle" au Burundi et en Afrique de l'Est.
          </p>
        </div>
      </section>

      {/* Qui nous sommes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fade-in">
            <SectionTitle
              title="Qui nous sommes"
              subtitle="Notre mission, notre vision et notre engagement"
            />
          </ScrollAnimation>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <ScrollAnimation animation="slide-left">
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="flex items-start mb-4">
                <Target className="text-primary mr-3 flex-shrink-0" size={32} />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Notre Mission
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Investir dans les PME et entrepreneurs prometteurs au Burundi
                    et en Afrique de l'Est, en particulier dans le "missing
                    middle". Nous les aidons à passer de l'informel au formel et
                    à accéder au capital nécessaire pour leur croissance.
                  </p>
                </div>
              </div>
            </Card>
            </ScrollAnimation>
            <ScrollAnimation animation="slide-right">
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="flex items-start mb-4">
                <Eye className="text-primary mr-3 flex-shrink-0" size={32} />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Notre Vision
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Créer un écosystème entrepreneurial dynamique et durable au
                    Burundi, où les PME peuvent prospérer, créer des emplois et
                    contribuer significativement au développement économique de
                    la région.
                  </p>
                </div>
              </div>
            </Card>
            </ScrollAnimation>
          </div>
          <ScrollAnimation animation="fade-in" delay={300}>
            <Card className="bg-primary/5 hover:shadow-xl transition-all duration-300">
            <div className="flex items-start">
              <MapPin className="text-primary mr-3 flex-shrink-0" size={32} />
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Zone géographique
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Basés à Bujumbura, Burundi, nous opérons principalement au
                  Burundi avec une vision régionale pour l'Afrique de l'Est. Nous
                  comprenons les défis et opportunités uniques de ce marché et
                  adaptons notre approche en conséquence.
                </p>
              </div>
            </div>
          </Card>
          </ScrollAnimation>
        </div>
      </section>

      {/* Notre philosophie */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fade-in">
            <SectionTitle
              title="Notre philosophie d'investissement"
              subtitle="Une approche centrée sur l'impact et l'accompagnement"
            />
          </ScrollAnimation>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollAnimation animation="scale" delay={0}>
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Focus sur le Missing Middle
              </h3>
              <p className="text-gray-700">
                Nous ciblons spécifiquement les entreprises qui se situent entre
                les micro-entreprises et les grandes corporations. Ces PME
                représentent un potentiel énorme mais restent largement
                sous-financées.
              </p>
            </Card>
            </ScrollAnimation>
            <ScrollAnimation animation="scale" delay={150}>
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Impact Social
                </h3>
                <p className="text-gray-700">
                  Chaque investissement doit générer un impact social mesurable :
                  création d'emplois, amélioration des conditions de vie,
                  développement économique local, et transformation du secteur
                  informel.
                </p>
              </Card>
            </ScrollAnimation>
            <ScrollAnimation animation="scale" delay={300}>
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Accompagnement Long Terme
              </h3>
              <p className="text-gray-700">
                Nous ne nous contentons pas de fournir du capital. Nous
                accompagnons nos entreprises partenaires sur le long terme avec
                de l'expertise, des connexions et un support stratégique.
              </p>
            </Card>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation animation="fade-in">
            <SectionTitle
              title="Notre équipe"
              subtitle="Des experts passionnés par l'entrepreneuriat et le développement"
            />
          </ScrollAnimation>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <ScrollAnimation
                key={member.id}
                animation="scale"
                delay={index * 100}
              >
                <Card className="text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={128}
                      height={128}
                      className="rounded-full"
                    />
                  ) : (
                    <Users className="text-gray-400" size={48} />
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary-dark text-sm mt-4 inline-block"
                  >
                    LinkedIn →
                  </a>
                )}
              </Card>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

