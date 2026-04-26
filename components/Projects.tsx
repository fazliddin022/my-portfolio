const PROJECTS = [
  {
    num: "01",
    name: "E-commerce Platform",
    tags: "React · Stripe · 2026",
  },
  {
    num: "02",
    name: "SaaS Dashboard",
    tags: "Next.js · Supabase · 2026",
  },
  {
    num: "03",
    name: "Real-time Chat",
    tags: "Socket.io · Node · 2026",
  },
  {
    num: "04",
    name: "Movie Archive",
    tags: "Next.js · TMDB API · 2026",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-t border-gray-800 px-12 py-32 -mx-12">
      <p className="font-(family-name:--font-jetbrains) text-sm text-gray-400 uppercase tracking-widest mb-12 flex items-center gap-4">
        <span className="w-10 h-px bg-[#d4ff3c]" />
        02 — Selected work
      </p>

      <h2 className="font-(family-name:--font-fraunces) text-4xl md:text-6xl lg:text-7xl font-light leading-none mb-16">
        Recent <em className="italic text-[#d4ff3c]">projects</em>.
      </h2>

      <div>
        {PROJECTS.map((project) => (
          <div
            key={project.num}
            className="group grid grid-cols-[40px_1fr] md:grid-cols-[80px_1fr_auto] gap-4 md:gap-12 py-8 md:py-10 border-b border-gray-800 items-center cursor-pointer relative overflow-hidden hover:pl-6 transition-all duration-500"
          >
            <span className="absolute left-0 top-0 w-0 h-full bg-[#d4ff3c] opacity-[0.08] group-hover:w-full transition-all duration-500 -z-10" />

            <div className="font-(family-name:--font-jetbrains) text-sm text-gray-400">
              {project.num}
            </div>

            <div className="font-(family-name:--font-fraunces) text-3xl md:text-5xl lg:text-6xl font-light tracking-tight group-hover:italic group-hover:text-[#d4ff3c] transition-all">
              {project.name}
            </div>

            <div className="col-span-2 md:col-span-1 font-(family-name:--font-jetbrains) text-xs text-gray-400 uppercase tracking-wider">
              {project.tags}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}