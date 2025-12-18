import { Link } from "react-router-dom";

export default function ProjectCard({ id, img, title, desc, link }) {
  return (
    <div className="bg-[#111] rounded-xl hover:-translate-y-2 transition">
      <img src={img} className="h-52 w-full object-cover rounded-t-xl" />

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-400 mb-4">{desc}</p>

        <div className="flex gap-4">
          <Link
            to={`/projects/${id}`}
            className="text-blue-400 font-semibold hover:underline"
          >
            Lihat Detail
          </Link>

          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 font-semibold hover:underline"
            >
            
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
