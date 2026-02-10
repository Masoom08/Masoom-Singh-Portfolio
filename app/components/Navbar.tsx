"use client";

export default function Navbar() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="
        fixed top-0 left-0 w-full
        z-50
        bg-black/80
        backdrop-blur-md
        border-b border-white/10
      "
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="font-bold text-lg text-white" onClick={() => scrollTo("hero")}>Masoom</h1>

        <div className="space-x-6 text-sm">
          <button
            className="text-white hover:text-purple-400 transition"
            onClick={() => scrollTo('about')}
          >
            About
          </button>
          <button
            className="text-white hover:text-purple-400 transition"
            onClick={() => scrollTo('skills')}
          >
            Skills
          </button>
          <button
            className="text-white hover:text-purple-400 transition"
            onClick={() => scrollTo('education')}
          >
            Education
          </button>
          <button
            className="text-white hover:text-purple-400 transition"
            onClick={() => scrollTo('experience')}
          >
            Experience
          </button>
          <button
            className="text-white hover:text-purple-400 transition"
            onClick={() => scrollTo('projects')}
          >
            Projects
          </button>
          <button
            className="text-white hover:text-purple-400 transition"
            onClick={() => scrollTo('certifications')}
          >
            Certifications
          </button>
         <button
            className="text-white hover:text-purple-400 transition"
            onClick={() => scrollTo('leadership')}
          >
            Leadership
          </button>
          
          <button
            className="text-white hover:text-purple-400 transition"
            onClick={() => scrollTo('contact')}
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
}
