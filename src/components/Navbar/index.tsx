import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Solution", href: "#solution" },
  { label: "Process", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Platform", href: "#platform" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);
  return (
    <header className="fixed -top-4 left-0 right-0 z-[9999] lg:bg-[#f9f9f9]/80 backdrop-blur-xl ">
      <div className="px-2 py-4 lg:px-10 lg:py-5"></div>
      <nav
        aria-label="Primary navigation"
        className="  mx-auto   flex  items-center  justify-between  w-full  max-w-6xl px-0 py-2 lg:grid lg:grid-cols-[1fr_auto_1fr]  lg:rounded-full lg:bg-white lg:px-12 lg:py-3 lg:shadow-sm "
      >
        <a aria-label="Home" className="w-fit" href="#home">
          <img
            alt=""
            className=" h-10 w-10 object-contain ml-2"
            src="/assets/images/logo.png"
          />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navigationLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                aria-current={label === "Home" ? "page" : undefined}
                className={`text-[17px] font-medium transition-colors duration-200
                ${
                  activeSection === href.replace("#", "")
                    ? "text-[#ef9700]"
                    : "text-[#8b8b8b] hover:text-[#ef9700]"
                }

                `}
                href={href}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center">
          <a
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#0A192F] to-[#002966] px-[14px] py-[10px] text-sm font-medium text-white transition-all duration-200 hover:brightness-110 lg:mr-2 lg:inline-flex"
            href="#sign-in"
          >
            Sign In
            <span aria-hidden="true" className="text-lg leading-none">
              ↗
            </span>
          </a>

          <motion.button
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.9 }}
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            className="mr-2 grid h-10 w-10 place-items-center rounded-full text-[#071c3e] transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9AA00] lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                {menuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
            className="mx-5 mt-3 overflow-hidden rounded-3xl bg-white shadow-2xl lg:hidden"
          >
            {navigationLinks.map(({ label, href }, index) => (
              <motion.a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.2,
                }}
                className="flex justify-center border-b border-gray-100 px-10 py-4 text-[#292929] transition-colors duration-200 hover:bg-[#fafafa] hover:text-[#E9AA00] last:border-none"
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
