"use client";

import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import ScrollAnimation from "@/components/ScrollAnimation";
import { projects, getAllSectors } from "@/data/projects";
import { Filter } from "lucide-react";

export default function ProjectsPage() {
  const [selectedSector, setSelectedSector] = useState<string>("all");
  const sectors = getAllSectors();

  const filteredProjects =
    selectedSector === "all"
      ? projects
      : projects.filter((p) => p.sector === selectedSector);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation animation="fade-in">
          <SectionTitle
            title="Nos Projets"
            subtitle="Découvrez les entreprises que nous accompagnons dans leur croissance et leur transformation"
          />
        </ScrollAnimation>

        {/* Filter Section */}
        <ScrollAnimation animation="fade-in" delay={200}>
          <div className="mb-8 flex flex-wrap items-center gap-4">
          <div className="flex items-center text-gray-700 font-medium">
            <Filter size={20} className="mr-2" />
            <span>Filtrer par secteur :</span>
          </div>
          <button
            onClick={() => setSelectedSector("all")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedSector === "all"
                ? "bg-primary text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            Tous
          </button>
          {sectors.map((sector) => (
            <button
              key={sector}
              onClick={() => setSelectedSector(sector)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedSector === sector
                  ? "bg-primary text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {sector}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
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
        ) : (
          <ScrollAnimation animation="fade-in">
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                Aucun projet trouvé pour ce secteur.
              </p>
            </div>
          </ScrollAnimation>
        )}

        {/* Results count */}
        <ScrollAnimation animation="fade-in" delay={300}>
          <div className="mt-8 text-center text-gray-600">
          <p>
            {filteredProjects.length} projet{filteredProjects.length > 1 ? "s" : ""}{" "}
            {selectedSector !== "all" && `dans le secteur ${selectedSector}`}
          </p>
        </div>
        </ScrollAnimation>
      </div>
    </div>
  );
}

