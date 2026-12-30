import Tilt from "react-parallax-tilt";
import { FiDownload } from "react-icons/fi";

const info = [
  { label: "Name", value: "Devanshu Chandel" },
  { label: "Occupation", value: "Full Stack Developer" },
  { label: "Stack", value: "MongoDB, Express, React, Node.js" },
  { label: "Education", value: "B.Tech, 2023 – 2026 (CGPI 7.74 / 10)" },
  { label: "Experience", value: "Full Stack Developer Trainee" },
  { label: "Email", value: "devanshuchandel@gmail.com", href: "mailto:devanshuchandel@gmail.com" },
];

function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-slate-100 px-[8%] py-24"
    >
      {/* Giant faint name in the background */}
      <span className="pointer-events-none absolute top-0 left-0 rotate-180 text-[10rem] leading-none font-bold text-slate-300/40 select-none [writing-mode:vertical-rl]">
        Devanshu
      </span>

      <div className="relative grid items-center gap-20 md:grid-cols-2">
        {/* ---------- Left: image block ---------- */}
        <div className="relative mx-auto w-full max-w-md">
          {/* Outlined square, behind the photo */}
          <div
            className="absolute -top-6 -right-6 h-28 w-28 border-4 border-green-400"
            data-aos="fade-right"
            data-aos-duration="2000"
            data-aos-delay="800"
          />

          {/* The photo, with tilt */}
          <Tilt
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            perspective={1000}
            className="relative z-10"
          >
            <img src="/about.jpg" alt="Devanshu" className="w-full rounded-xl" />
          </Tilt>

          {/* Solid squares, in front of the photo */}
          <div
            className="absolute top-16 -left-10 z-20 h-24 w-24 bg-green-400"
            data-aos="fade-right"
            data-aos-duration="2000"
            data-aos-delay="800"
          />
          <div className="absolute -bottom-8 right-16 z-20 h-16 w-12 bg-green-400" />

          {/* Rotating "Download my CV" badge */}
          <div className="absolute -bottom-10 -left-8 z-20 h-40 w-40 rounded-full bg-white shadow-lg">
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 animate-[spin_12s_linear_infinite]"
            >
              <defs>
                <path
                  id="cv-circle"
                  d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text
                fontSize="8.5"
                fontWeight="600"
                letterSpacing="1"
                className="fill-zinc-800"
              >
                <textPath href="#cv-circle">
                  DOWNLOAD MY CV • DOWNLOAD MY CV •
                </textPath>
              </text>
            </svg>

            <a
              href="/cv.pdf"
              download
              aria-label="Download CV"
              className="absolute inset-0 flex items-center justify-center text-3xl text-green-500 transition hover:scale-110"
            >
              <FiDownload />
            </a>
          </div>
        </div>

        {/* ---------- Right: text ---------- */}
        <div>
          <p className="mb-3 font-semibold tracking-[0.4em] text-green-500">
            ABOUT ME
          </p>
          <h2 className="text-4xl leading-tight font-bold text-zinc-900 md:text-5xl">
            I Build Web Apps that Work
          </h2>

          <p className="mt-8 text-zinc-600">
            I'm a MERN stack developer who enjoys turning ideas into fast, clean
            web applications. I care about readable code, responsive design and
            apps that feel good to use.
          </p>
          <p className="mt-4 text-zinc-600">
            Outside of code, I like learning new tools and building things from
            scratch.
          </p>

          <dl className="mt-8 grid gap-y-3 border-y border-zinc-300 py-8 sm:grid-flow-col sm:grid-rows-3 sm:gap-x-10">
            {info.map(({ label, value }) => (
              <div key={label} className="flex gap-4">
                <dt className="w-28 shrink-0 font-semibold text-zinc-900">
                  {label}
                </dt>
                <dd className="text-zinc-600">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex items-center gap-6">
            <span className="font-serif text-4xl text-green-500 italic">
              Devanshu
            </span>
            <div>
              <p className="font-semibold text-zinc-900 uppercase">Devanshu</p>
              <p className="text-sm text-zinc-500">MERN Stack Developer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;