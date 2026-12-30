import { FiMonitor, FiServer, FiDatabase, FiTool } from "react-icons/fi";

const groups = [
  {
    icon: FiMonitor,
    title: "Frontend",
    skills: ["React", "JavaScript", "Tailwind CSS", "HTML & CSS"],
  },
  {
    icon: FiServer,
    title: "Backend",
    skills: ["Node.js", "Express", "REST APIs"],
  },
  {
    icon: FiDatabase,
    title: "Database",
    skills: ["MongoDB", "Mongoose"],
  },
  {
    icon: FiTool,
    title: "Tools",
    skills: ["Git & GitHub", "VS Code", "Postman", "Vite"],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 bg-zinc-900 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[length:6px_6px] px-[8%] py-24"
    >
      <p className="mb-3 font-medium tracking-[0.4em] text-green-400">
        MY SKILLS
      </p>
      <h2 className="text-4xl font-semibold md:text-5xl">Tools I build with</h2>
      <p className="mt-4 max-w-xl text-zinc-400">
        The stack I use to take an idea from the database to the browser.
      </p>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map(({ icon: Icon, title, skills }, index) => (
          <div
            key={title}
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay={index * 100}
          >
            <div className="h-full rounded-2xl border border-zinc-700 bg-zinc-800 p-7 transition duration-300 hover:-translate-y-1.5 hover:border-green-400">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-zinc-900 text-2xl text-green-400">
                <Icon />
              </div>
              <h3 className="mt-6 mb-4 text-2xl font-medium">{title}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 text-sm text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-zinc-700 pt-8">
        <span className="font-medium text-green-400">Currently exploring</span>
        <span className="text-zinc-400">[Something you are learning right now]</span>
      </div>
    </section>
  );
}

export default Skills;