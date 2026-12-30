import { useState } from "react";
import { FiMail, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";

const FORM_URL = "https://formspree.io/f/xjyrlenj";

const details = [
  { icon: FiMail, label: "Email", value: "devanshuchandel9@gmail.com" },
  { icon: FiMapPin, label: "Location", value: "Bilaspur, India" },
];

const socials = [
  { icon: FiGithub, label: "GitHub", href: "https://github.com/Devanshu-Chandel" },
  { icon: FiLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/devanshu-chandel" },
];

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3.5 text-zinc-900 outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-400/30";

function Contact() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch(FORM_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-slate-200 px-[8%] py-24 text-zinc-900"
    >
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Left: text + details */}
        <div data-aos="fade-up" data-aos-duration="700">
          <p className="mb-3 font-medium tracking-[0.4em] text-green-700">
            CONTACT
          </p>
          <h2 className="text-4xl leading-tight font-semibold md:text-5xl">
            Let's build something together
          </h2>
          <p className="mt-4 text-zinc-600">
            Open to full-time Full stack, MERN developer roles and freelance web projects. Send me a message and I'll reply within a day.
          </p>

          <div className="mt-9 space-y-5">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-xl text-green-700">
                  <Icon />
                </span>
                <div>
                  <p className="text-sm text-zinc-500">{label}</p>
                  <p className="font-semibold">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-400 px-5 py-3 text-sm font-semibold transition hover:border-green-600 hover:text-green-700"
              >
                <Icon />
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: the form */}
        <div
          data-aos="fade-up"
          data-aos-duration="700"
          data-aos-delay="100"
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl bg-white p-8 shadow-xl md:p-9"
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-semibold">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                placeholder="Tell me a little about your project or role"
                className={`${inputClass} resize-y`}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full cursor-pointer rounded-lg bg-green-400 py-4 font-semibold text-zinc-950 uppercase transition hover:bg-green-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>

            <p role="status" className="min-h-6 text-sm">
              {status === "success" && (
                <span className="text-green-700">
                  Thanks! Your message was sent. I will reply soon.
                </span>
              )}
              {status === "error" && (
                <span className="text-red-700">
                  Something went wrong. Please try again, or email me directly.
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;