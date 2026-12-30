import Tilt from "react-parallax-tilt";
import { FiTarget, FiSettings, FiUsers, FiGrid } from "react-icons/fi";

const features = [
  {
    icon: FiTarget,
    title: "Dedication",
    text: "I give every project my full focus and see it through to the end.",
  },
  {
    icon: FiSettings,
    title: "Smart Work",
    text: "I plan before I code, so the solution is clean, fast and easy to maintain.",
  },
  {
    icon: FiUsers,
    title: "Collaboration",
    text: "I communicate clearly and enjoy working with teams and clients.",
  },
  {
    icon: FiGrid,
    title: "Technology",
    text: "I build full-stack apps with MongoDB, Express, React and Node.js.",
  },
];

function Features() {
  return (
    <section className="bg-slate-200 px-[8%] py-20">
      <div className="grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text }, index) => (
          <Tilt
            key={title}
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            perspective={1000}
            className={`rounded-xl bg-white p-8 shadow-xl ${
              index % 2 === 1 ? "lg:mt-16" : ""
            }`}
          >
            <Icon className="mb-6 text-5xl text-green-500" />
            <h3 className="mb-3 text-xl font-semibold text-zinc-900">
              {title}
            </h3>
            <p className="text-zinc-600">{text}</p>
          </Tilt>
        ))}
      </div>
    </section>
  );
}

export default Features;