import { Link } from "react-scroll";
import { motion } from "framer-motion";

const Navbar = () => {
  const navItems = [
    { name: "home", to: "home" },
    { name: "about", to: "about" },
    { name: "projects", to: "projects" },
    { name: "contact", to: "contact" },
  ];

  return (
    <nav className="fixed inset-x-0 top-4 z-50 flex justify-center px-2 sm:top-6">
      <div
        className="
          flex w-full max-w-[420px] items-center justify-between
          rounded-full border border-zinc-700/70
          bg-zinc-950/90 backdrop-blur-md
          p-[1px] sm:p-[3px]
          shadow-[0_4px_12px_rgba(0,0,0,0.25)]
          transition-colors duration-300
          hover:border-zinc-600
        "
      >
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.to}
            smooth={true}
            duration={500}
            spy={true}
            activeClass="bg-zinc-800 !text-white"
            className="
              flex flex-1 cursor-pointer items-center justify-center
              rounded-full text-zinc-300
              transition-colors duration-300
              hover:text-white
            "
          >
            <motion.span
              whileTap={{ scale: 0.95 }}
              className="
    block whitespace-nowrap
    py-[5px] sm:py-[5px]
    font-didact font-medium lowercase
    leading-normal tracking-wide
  "
            >
              {item.name}
            </motion.span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
