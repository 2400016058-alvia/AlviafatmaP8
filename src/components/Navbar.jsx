import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="fixed w-full top-0 bg-black/80 backdrop-blur z-[9999] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between">
        
        {/* LOGO / NAMA */}
        <Link
          to="/"
          className="text-xl font-bold text-[#60a5fa] cursor-pointer"
        >
          ALVIA FATMA
        </Link>

        <nav className="space-x-6 text-sm">
          <Link to="/" className="hover:text-[#60a5fa]">
            Home
          </Link>

          <Link to="/about" className="hover:text-[#60a5fa]">
            About Me
          </Link>

          <Link to="/projects" className="hover:text-[#60a5fa]">
            Projects
          </Link>

          <Link to="/contact" className="hover:text-[#60a5fa]">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
