import { useState, useEffect } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function Navbar() {   
  const [open, setOpen] = useState(false); 
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 flex w-full items-center justify-between px-[8%] duration-300 transition-all ${
        scrolled
          ? "bg-zinc-950/90 py-3 shadow-lg backdrop-blur-md"
          : "bg-transparent py-6"
      }`}
    >
            

      <button
        className="cursor-pointer text-2xl md:hidden"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? "✕" : "☰"}
      </button>

      <nav
        className={`${open ? "flex" : "hidden"} absolute top-full left-0 w-full flex-col items-center gap-5 bg-zinc-900 py-6 md:static md:ml-auto md:mr-8 md:flex md:w-auto md:flex-row md:gap-8 md:bg-transparent md:py-0`}
      >
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => setOpen(false)}
            className="text-zinc-300 transition-colors hover:text-green-400"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a
        href="/cv.pdf"
        download
        className="hidden rounded-md border border-green-400 px-5 py-2 text-sm uppercase text-green-400 transition hover:bg-green-400 hover:text-zinc-950 md:block"
      >
        Download CV
      </a>
    </header>
  );
}

export default Navbar;