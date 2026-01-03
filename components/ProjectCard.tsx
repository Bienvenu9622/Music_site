import Card from "./Card";
import { Project } from "@/data/projects";
import { MapPin, TrendingUp } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Card href={`/projects/${project.id}`} className="h-full flex flex-col">
      <div className="flex-1">
        <div className="mb-4">
          <span 
            className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full"
            style={{ 
              backgroundColor: 'rgba(232, 135, 55, 0.1)',
              color: '#E88737'
            }}
          >
            {project.sector}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin size={16} className="mr-1" />
          <span className="text-sm">{project.location}</span>
        </div>
        <p className="text-gray-700 mb-4 line-clamp-3">{project.description}</p>
      </div>
      {project.impact && project.impact.length > 0 && (
        <div className="border-t border-gray-100 pt-4 mt-4">
          <div className="flex items-center mb-2">
            <TrendingUp size={16} className="text-secondary mr-2" />
            <span className="text-sm font-semibold text-gray-700">Impact</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {project.impact.slice(0, 2).map((impact, index) => (
              <div key={index} className="text-sm">
                <span className="font-bold text-primary" style={{ color: '#E88737' }}>{impact.value}</span>
                <span className="text-gray-600 ml-1">{impact.metric}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default ProjectCard;

