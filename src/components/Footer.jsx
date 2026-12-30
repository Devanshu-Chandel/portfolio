import { FiArrowUp } from "react-icons/fi";

function Footer() {
  return (
    <footer className="bg-zinc-900 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[length:6px_6px] px-[8%] py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 text-zinc-400">
        <p>
          © {new Date().getFullYear()} Devanshu. Built with React and Tailwind
          CSS.
        </p>
        <a
          href="#home"
          aria-label="Back to top"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-green-400 text-xl text-zinc-950 transition hover:bg-green-300"
        >
          <FiArrowUp />
        </a>
      </div>
    </footer>
  );
}

export default Footer;