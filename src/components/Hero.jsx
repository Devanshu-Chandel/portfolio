import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center bg-zinc-900 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[length:6px_6px] px-[8%] pt-24"
    >
      <div className="grid w-full items-center gap-10 md:grid-cols-2">
        {/* Left side: text */}
        <div>
          <p className="mb-3 tracking-[0.3em] text-green-400">HELLO I'M</p>

          <h1 className="text-6xl leading-tight font-bold md:text-8xl">
            Devanshu
          </h1>

          <h2 className="mt-6 text-2xl font-semibold">
            A Passionate{" "}
            <span className="text-green-400">
              <TypeAnimation
                sequence={[
                  "Software Engineer",
                  1500,
                  "Freelancer",
                  1500,
                  "Web Designer",
                  1500,
                ]}
                speed={50}
                deletionSpeed={60}
                repeat={Infinity}
                cursor={false}
              />
              <span className="animate-pulse">_</span>
            </span>
          </h2>

          <a
            href="#contact"
            className="mt-10 inline-block rounded-md bg-green-400 px-8 py-4 font-semibold text-zinc-950 uppercase transition hover:bg-green-300"
          >
            Say Hello
          </a>
        </div>

        {/* Right side: photo with circle behind it */}
        <div className="relative flex justify-center ">
          <div className="absolute bottom-0 h-72 w-72 rounded-full bg-zinc-800  md:h-[28rem] md:w-[28rem]" />
          <img
            src="/Devanshu photo 4K.png"
            alt="Devanshu"
            className="relative rounded-full z-10 h-80  md:h-[32rem] "
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;    