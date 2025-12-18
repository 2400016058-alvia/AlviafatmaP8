import { useParams } from "react-router-dom";
import { projectsData } from "../data/projectsData";

export default function ProjectDetail() {
  const { id } = useParams();

  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="pt-32 text-center text-white">
        Proyek tidak ditemukan
      </div>
    );
  }

  return (
    <div className="pt-32 px-10 pb-20 max-w-5xl mx-auto text-white">
      
      {/* JUDUL */}
      <h1 className="text-4xl font-bold text-blue-400 mb-4">
        {project.title}
      </h1>

      {/* DESKRIPSI DETAIL */}
      <p className="text-gray-300 text-lg">
        {project.detail}
      </p>

      {/* LINK KE PROJECT */}
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-6 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl transition"
        >
          Kunjungi Project
        </a>
      )}
    </div>
  );
}
