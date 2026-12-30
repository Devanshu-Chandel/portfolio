import { FiDownload } from "react-icons/fi";

const timeline = [
  {
    id: 1,
    period: "NOV 2025 – APR 2026",
    title: "Full Stack Developer Trainee",
    place: "Caresort Solutions Private Limited",
    points: [
      "Trained in full-stack web development with the MERN stack, covering the complete workflow from UI to database to deployment.",
      "Learned to build React frontends and Node.js/Express REST APIs with MongoDB integration and JWT-based authentication.",
    ],
  },
  {
    id: 2,
    period: "2023 – 2026",
    title: "Bachelor of Technology (B.Tech.)",
    place: "University Institute of Technology, Himachal Pradesh University, Shimla",
    points: ["CGPI: 7.74 / 10"],
  },
  {
    id: 3,
    period: "2020 – 2023",
    title: "Diploma",
    place: "Government Polytechnic Bilaspur, Himachal Pradesh",
    points: ["Percentage: 70%"],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 bg-zinc-900 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[length:6px_6px] px-[8%] py-24"
    >
      <div className="grid gap-14 lg:grid-cols-3 lg:gap-20">
        {/* Left: heading + CV button */}
        <div>
          <p className="mb-3 font-medium tracking-[0.4em] text-green-400">
            RESUME
          </p>
          <h2 className="text-4xl font-semibold md:text-5xl">
            Experience &amp; education
          </h2>
          <p className="mt-4 text-zinc-400">
            Where I have worked and studied, with what I actually did.
          </p>
          <a
            href="/cv.pdf"
            download
            className="mt-8 inline-flex items-center gap-2.5 rounded-lg bg-green-400 px-7 py-3.5 text-sm font-semibold text-zinc-950 uppercase transition hover:bg-green-300"
          >
            Download CV
            <FiDownload />
          </a>
        </div>

        {/* Right: the timeline */}
        <div className="border-l-2 border-zinc-700 pl-9 lg:col-span-2">
          {timeline.map((item, index) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay={index * 150}
              className="relative pb-12 last:pb-0"
            >
              <span className="absolute top-1.5 -left-11 h-3.5 w-3.5 rounded-full bg-green-400" />

              <p className="text-sm font-semibold tracking-wider text-green-400">
                {item.period}
              </p>
              <h3 className="mt-2 text-2xl font-medium">{item.title}</h3>
              <p className="mt-1 text-zinc-400">{item.place}</p>

              {item.points.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-zinc-300">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;