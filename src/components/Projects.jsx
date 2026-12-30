import { useState, useEffect } from "react";
import AOS from "aos";
import { FiArrowUpRight } from "react-icons/fi";

const projects = [
  {
    id: 1,
    title: "Persona AI",
    category: "Web",
    description:
      "An AI chat app where you talk to different personas, like a Teacher or an Interview Coach, or create your own. Conversations are saved so you can pick up where you left off.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Gemini API"],
    challenge:
      "Handled flaky AI responses with a request timeout, retries and a fallback model, so a temporary Gemini error doesn't break the chat.",
    image: "/persona-ai.png",
    live: "https://persona-ai-sigma-one.vercel.app/",
    liveLabel: "Live demo",
    github: "https://github.com/Devanshu-Chandel/persona-ai",
  },
  {
    id: 2,
    title: "Blogify",
    category: "Web",
    description:
      "A full-stack blogging platform where users sign up, write, edit and delete posts, and like and comment on each other's posts.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    challenge:
      "Secured the API with JWT auth, rate-limited login and signup, and added helmet security headers.",
    image: "/blogify.png",
    live: "https://blogify-client-neon.vercel.app/",
    liveLabel: "Live demo",
    github: "https://github.com/Devanshu-Chandel/Blogify",
  },
];

const filters = ["All", "Web", "Hardware"];

function Projects() {
  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  useEffect(() => {
    AOS.refreshHard();
  }, [filter]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-slate-200 px-[8%] py-24 text-zinc-900"
    >
      <p className="mb-3 font-medium tracking-[0.4em] text-green-700">
        MY WORK
      </p>
      <h2 className="text-4xl font-semibold md:text-5xl">
        Projects I have built
      </h2>
      <p className="mt-4 max-w-xl text-zinc-600">
        A few things I built end to end, each with a live demo and the code.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {filters.map((name) => (
          <button
            key={name}
            onClick={() => setFilter(name)}
            className={`cursor-pointer rounded-full border px-6 py-2.5 font-medium transition-colors ${
              filter === name
                ? "border-green-400 bg-green-400 text-zinc-950"
                : "border-slate-400 text-zinc-800 hover:border-green-600"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {visible.map((project, index) => (
          <div
            key={project.id}
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay={(index % 2) * 100}
          >
            <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
              <div className="overflow-hidden bg-slate-100">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-56 items-center justify-center text-sm text-zinc-500 transition-transform duration-500 group-hover:scale-105">
                    Screenshot or GIF goes here
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-7">
                <span className="text-xs font-semibold tracking-widest text-green-700 uppercase">
                  {project.category}
                </span>
                <h3 className="mt-2 text-2xl font-semibold">{project.title}</h3>
                <p className="mt-3 text-zinc-600">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate-100 px-3 py-1 text-sm text-zinc-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {project.challenge && (
                  <p className="mt-5 border-t border-slate-200 pt-4 text-sm text-zinc-600">
                    <strong className="text-zinc-900">Challenge:</strong>{" "}
                    {project.challenge}
                  </p>
                )}

                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-green-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-green-300"
                  >
                    {project.liveLabel}
                    <FiArrowUpRight />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold transition hover:border-green-600"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;