import ProjectCard from "../components/ProjectCard";
import { projectsData } from "../data/projectsData";

export default function Projects() {
  return (
    <section className="pt-32 px-10 pb-20">
      <h2 className="text-4xl font-bold text-center text-blue-400 mb-16">
        Proyek Terbaru
      </h2>

      <div className="grid md:grid-cols-3 gap-14">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}
