import { AiOutlineLinkedin } from "react-icons/ai";
import { FiTwitter, FiMail } from "react-icons/fi";
import { AiOutlineGithub } from "react-icons/ai";
import { AiOutlineInstagram } from "react-icons/ai";
import { AiOutlineMedium } from "react-icons/ai";

const Hero = () => {
  return (
    <section
      className="
    min-h-[55svh]
    sm:min-h-[65svh]
    md:min-h-[70svh]
    lg:min-h-[75svh]
    xl:min-h-[77svh]
    2xl:min-h-[80svh]
    w-full bg-zinc-950
    flex flex-col items-center justify-center
    px-6 sm:px-8 lg:px-12
    py-12 sm:py-16 lg:py-20
    text-center
  "
    >
      <div className="flex w-full max-w-3xl flex-col">
        <h2
          className="
    w-full max-w-xl
    font-elite font-bold text-left text-white
    text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-5xl
    leading-tight tracking-wide
  "
        >
          Anshika Paliwal.
        </h2>
        <p
          className="
    w-full max-w-xl
    font-didact font-medium text-left text-zinc-400
    sm:text-md md:text-md lg:text-lg
    mt-3 sm:mt-4 lg:mt-5
    leading-relaxed tracking-wide
  "
        >
          Hi, I'm a Software Engineer based in India who enjoys building
          experiences around products from 0 to 1 and working across the stack.
        </p>
        {/* Social Links */}
        <div className="mx-2 mt-6 sm:mt-8 lg:mt-10 flex w-full max-w-xl flex-wrap items-center justify-start gap-3 sm:gap-6">
          <a href="mailto:paliwal.anshika2028@gmail.com" aria-label="Email">
            <FiMail className="text-4xl text-zinc-400 p-2 rounded-xl transition-all duration-300 hover:scale-110 hover:bg-zinc-700 hover:text-white hover:shadow-md cursor-pointer" />
          </a>
          <a
            href="https://www.linkedin.com/in/contactanshikapaliwal/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <AiOutlineLinkedin className="text-4xl text-zinc-400 p-2 rounded-xl transition-all duration-300 hover:scale-110 hover:bg-zinc-700 hover:text-white hover:shadow-md cursor-pointer" />
          </a>
          <a
            href="https://twitter.com/AnshikaPaliwal4"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <FiTwitter className="text-4xl text-zinc-400 p-2 rounded-xl transition-all duration-300 hover:scale-110 hover:bg-zinc-700 hover:text-white hover:shadow-md cursor-pointer" />
          </a>
          <a
            href="https://github.com/Anshika-Paliwal"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <AiOutlineGithub className="text-4xl text-zinc-400 p-2 rounded-xl transition-all duration-300 hover:scale-110 hover:bg-zinc-700 hover:text-white hover:shadow-md cursor-pointer" />
          </a>
          <a
            href="https://www.instagram.com/anshikaapaliwal/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <AiOutlineInstagram className="text-4xl text-zinc-400 p-2 rounded-xl transition-all duration-300 hover:scale-110 hover:bg-zinc-700 hover:text-white hover:shadow-md cursor-pointer" />
          </a>
          <a
            href="https://medium.com/@anshikas-blogs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Medium"
          >
            <AiOutlineMedium className="text-4xl text-zinc-400 p-2 rounded-xl transition-all duration-300 hover:scale-110 hover:bg-zinc-700 hover:text-white hover:shadow-md cursor-pointer" />{" "}
          </a>
        </div>
        <div className="mt-8 sm:mt-10 lg:mt-12 h-px w-full max-w-xl bg-white/30" />{" "}
      </div>
    </section>
  );
};

export default Hero;
