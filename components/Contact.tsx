export default function Contact() {
  return (
    <section id="contact" className="text-center px-12 py-32 -mx-12">
      <p className="font-(family-name:--font-jetbrains) text-sm text-gray-400 uppercase tracking-widest mb-12 flex items-center justify-center gap-4">
        <span className="w-10 h-px bg-[#d4ff3c]" />
        03 — Contact
      </p>

      <h2 className="font-(family-name:--font-fraunces) text-5xl md:text-8xl lg:text-[10rem] font-light leading-none tracking-tight mb-12">
        Let&apos;s <em className="italic text-[#d4ff3c]">build</em>
        <br />
        together.
      </h2>

      <a
        href="mailto:khakimjonovfazliddin22@gmail.com"
        className="inline-block font-(family-name:--font-jetbrains) text-base md:text-lg text-white no-underline px-8 py-4 border border-white rounded-full transition-all duration-300 hover:bg-[#d4ff3c] hover:border-[#d4ff3c] hover:text-black"
      >
        khakimjonovfazliddin22@gmail.com →
      </a>
    </section>
  );
}