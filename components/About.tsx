const SKILLS = [
  { name: "React", level: "95%" },
  { name: "TypeScript", level: "85%" },
  { name: "Next.js", level: "90%" },
  { name: "Tailwind", level: "95%" },
];

export default function About() {
  return (
    <section id="about" className="px-12 py-32 mt-24 -mx-12">
      <p className="font-(family-name:--font-jetbrains) text-sm text-gray-400 uppercase tracking-widest mb-12 flex items-center gap-4">
        <span className="w-10 h-px bg-[#d4ff3c]" />
        01 — About
      </p>

      <h2 className="font-(family-name:--font-fraunces) text-4xl md:text-6xl lg:text-7xl font-light leading-none mb-16 max-w-4xl">
        I write <em className="italic text-[#d4ff3c]">code</em>, but really, I solve problems.
      </h2>

      <div className="grid md:grid-cols-2 gap-20 items-start">
        <div className="space-y-6">
          <p className="text-xl leading-relaxed text-gray-400">
            <strong className="text-white font-medium">Hey there.</strong> I'm a frontend developer focused on building web products from idea to launch.
          </p>
          <p className="text-xl leading-relaxed text-gray-400">
            I care about performance, clean code, and thoughtful design.
          </p>
          <p className="text-xl leading-relaxed text-gray-400">
            Currently <strong className="text-white font-medium">open to new opportunities</strong>.
          </p>
        </div>

        <ul className="space-y-3">
          {SKILLS.map((skill) => (
            <li
              key={skill.name}
              className="font-(family-name:--font-jetbrains) text-sm py-3 border-b border-gray-800 flex justify-between items-center"
            >
              <span className="flex items-center gap-3">
                <span className="text-[#d4ff3c]">→</span>
                {skill.name}
              </span>
              <span>{skill.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}