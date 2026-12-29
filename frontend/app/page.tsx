
const projects = [
  {
    number: "01",
    name: "Codebase Visualizer",
    description:
      "A full-stack tool that analyzes codebases and visualizes dependencies through interactive graphs.",
    tech: "FastAPI · React · Groq API",
    github: "https://github.com/Chakshu31106/codebase-visualizer", 
  },
  {
    number: "02",
    name: "Implied Volatility Surface Prediction",
    description:
      "Machine learning and interpolation techniques to reconstruct missing implied volatility values.",
    tech: "Python · Pandas · NumPy",
    github: "https://github.com/Chakshu31106/IV_SURFACE_RECONSTRUCTION_PS--2", 
  },
  {
    number: "03",
    name: "Smart Queue Token System",
    description:
      "An FSM-driven digital queue management system with automated token generation and notifications.",
    tech: "Verilog · FSM · Digital Logic",
    github: "", 
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#101525] text-white selection:bg-[#b5f36b] selection:text-black">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#101525]/95 px-8 py-5 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">

          <a href="#home" className="text-xl font-black tracking-widest text-[#b5f36b]">
            CHAKSHU<span className="text-white">.DEV</span>
          </a>

          <div className="flex flex-wrap items-center gap-5 text-xs font-bold text-gray-300 sm:gap-8 sm:text-sm">
            <a href="#home" className="transition hover:text-[#b5f36b]">HOME</a>
            <a href="#about" className="transition hover:text-[#b5f36b]">ABOUT</a>
            <a href="#projects" className="transition hover:text-[#b5f36b]">PROJECTS</a>
            <a href="#ai-tools" className="transition hover:text-[#b5f36b]">AI TOOLS</a>
          </div>

          <a
            href="#ai-tools"
            className="border-2 border-[#b5f36b] px-4 py-2 text-xs font-bold text-[#b5f36b] transition hover:bg-[#b5f36b] hover:text-black"
          >
            EXPLORE →
          </a>

        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="scroll-mt-24 mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-center px-8 py-24">
        <p className="mb-5 font-mono text-sm tracking-widest text-[#b5f36b]">
          &gt; PLAYER 001 // PORTFOLIO
        </p>

        <h2 className="max-w-4xl text-5xl font-black leading-tight md:text-7xl">
          HEY, I'M <span className="text-[#b5f36b]">CHAKSHU's</span>
          <br />
          AI POWERED PORTFOLIO ASSISTANT
          <br />
        </h2>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-400">
          Computer Science undergraduate at IIT Roorkee.
          Interested in software engineering, algorithms,
          machine learning and building interesting things.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="bg-[#b5f36b] px-7 py-4 font-bold text-black transition hover:-translate-y-1"
          >
            VIEW PROJECTS →
          </a>

          <a
            href="#ai-tools"
            className="border border-white/30 px-7 py-4 font-bold transition hover:border-[#b5f36b] hover:text-[#b5f36b]"
          >
            TRY MY AI
          </a>
        </div>

        <div className="mt-16 font-mono text-xs text-gray-500">
          LOCATION: IIT ROORKEE · STATUS: BUILDING SOMETHING COOL
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-24 border-y border-white/10 bg-[#171f32] px-8 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-sm text-[#b5f36b]">// 01. ABOUT ME</p>

          <h2 className="mt-4 text-3xl font-black md:text-4xl">
            A LITTLE ABOUT THE PLAYER
          </h2>

          <p className="mt-6 max-w-3xl leading-8 text-gray-400">
            I'm pursuing a B.Tech in Computer Science and Engineering
            at IIT Roorkee. I enjoy solving algorithmic problems,
            exploring AI and machine learning, and developing projects
            that combine software engineering with practical applications.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {["C++", "Python", "JavaScript", "React", "FastAPI", "PyTorch", "DSA", "Git"].map((skill) => (
              <span
                key={skill}
                className="border border-[#b5f36b]/30 px-4 py-2 font-mono text-sm text-[#b5f36b]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-24 mx-auto max-w-6xl px-8 py-24">
        <p className="font-mono text-sm text-[#b5f36b]">// 02. PROJECTS</p>

        <h2 className="mt-4 text-4xl font-black">
          THINGS I'VE BUILT
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.number}
              className="border border-white/10 bg-[#171f32] p-7 transition hover:-translate-y-2 hover:border-[#b5f36b]"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-sm text-[#b5f36b]">
                  PROJECT_{project.number}
                </p>

                {/* GITHUB ICON */}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.name} GitHub repository`}
                    title="View GitHub Repository"
                    className="text-gray-400 transition hover:scale-110 hover:text-[#b5f36b]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.05c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.94 10.94 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.74.81 1.18 1.84 1.18 3.1 0 4.42-2.68 5.39-5.24 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                  </a>
                )}
              </div>

              <h3 className="mt-6 text-xl font-bold">
                {project.name}
              </h3>

              <p className="mt-4 min-h-24 text-sm leading-7 text-gray-400">
                {project.description}
              </p>

              <p className="mt-6 border-t border-white/10 pt-5 font-mono text-xs text-[#b5f36b]">
                {project.tech}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AI TOOLS */}
      <section id="ai-tools" className="scroll-mt-24 border-y border-white/10 bg-[#171f32] px-8 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-sm text-[#b5f36b]">
            // 03. INTERACTIVE ZONE
          </p>

          <h2 className="mt-4 text-4xl font-black">
            CHOOSE YOUR NEXT QUEST
          </h2>

          <p className="mt-5 max-w-2xl text-gray-400">
            Don't just browse my portfolio. Interact with it.
            I've built two AI-powered features to help you explore my work.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            {/* CHAT WITH AI */}
            <div className="border border-[#b5f36b]/40 bg-[#101525] p-8">
              <div className="text-4xl">💬</div>

              <h3 className="mt-6 text-2xl font-bold">
                CHAT WITH MY AI
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                Have questions about my skills, projects, education
                or experience? Ask my AI portfolio assistant.
              </p>

              <a
                href="/chat"
                className="mt-8 inline-block bg-[#b5f36b] px-6 py-3 font-bold text-black transition hover:bg-white"
              >
                START CHAT →
              </a>
            </div>

            {/* CHECK JOB FIT */}
            <div className="border border-white/20 bg-[#101525] p-8">
              <div className="text-4xl">⚔️</div>

              <h3 className="mt-6 text-2xl font-bold">
                CHECK JOB FIT
              </h3>

              <p className="mt-4 leading-7 text-gray-400">
                Have a job description? Let my AI analyze the
                requirements and compare them with my profile.
              </p>

              <a
                href="/job-fit"
                className="mt-8 inline-block border border-white/30 px-6 py-3 font-bold text-white transition hover:border-[#b5f36b] hover:bg-[#b5f36b] hover:text-black"
              >
                ANALYZE JOB →
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-8 py-10 text-center">
        <p className="font-mono text-sm text-gray-500">
          GAME NOT OVER. STILL BUILDING.
        </p>

        <p className="mt-3 text-xs text-gray-600">
          © 2026 CHAKSHU · BUILT WITH NEXT.JS
        </p>
      </footer>

    </main>
  );
}
